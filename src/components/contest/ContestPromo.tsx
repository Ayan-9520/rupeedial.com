import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Trophy, X } from "lucide-react";
import { CRM_APP_URL } from "../../data/partnerPlans";
import {
  countdownParts,
  loadPublicContests,
  prettyDate,
  recordContestVisit,
  type PublicContestFeed,
} from "../../lib/publicContests";

const BLOCKED_POPUP = [
  "/check-eligibility",
  "/check-loan-eligibility",
  "/lead-form",
  "/partner-login",
  "/become-partner",
  "/login",
  "/bnpl-eligibility",
  "/pricing",
];

const EMPTY: PublicContestFeed = {
  items: [],
  published: 0,
  promo: {
    strip_text: "",
    popup_enabled: false,
    popup_delay_seconds: 5,
    popup_frequency_hours: 24,
    floating_trophy: false,
    popup_pages: [],
  },
  message: "",
};

const ContestFeedContext = createContext<PublicContestFeed>(EMPTY);

export function ContestFeedProvider({ children }: { children: ReactNode }) {
  const [feed, setFeed] = useState<PublicContestFeed>(EMPTY);
  useEffect(() => {
    loadPublicContests().then(setFeed);
  }, []);
  return <ContestFeedContext.Provider value={feed}>{children}</ContestFeedContext.Provider>;
}

export function useContestFeed() {
  return useContext(ContestFeedContext);
}

export function ContestAnnouncementStrip({ feed }: { feed: PublicContestFeed }) {
  useEffect(() => {
    if (!feed.published || feed.promo.strip_enabled === false) return;
    recordContestVisit(typeof window !== "undefined" ? window.location.pathname : "/", feed.items[0]?.slug || "", "website", "strip_impression");
  }, [feed.published, feed.promo.strip_enabled, feed.items]);
  if (!feed.published || feed.promo.strip_enabled === false) return null;
  const text = feed.promo.strip_text || `${feed.items[0]?.title || "Contest"} — Explore Exciting Travel Rewards.`;
  return (
    <div className="fixed inset-x-0 top-0 z-[120] overflow-hidden bg-[#10662A] text-white">
      <div className="mx-auto flex h-10 max-w-7xl items-center gap-3 px-4 text-sm">
        <Trophy className="contest-trophy-bob size-4 shrink-0" aria-hidden />
        <div className="contest-marquee min-w-0 flex-1 overflow-hidden">
          <p className="contest-marquee-track whitespace-nowrap font-semibold">
            {text} · {text}
          </p>
        </div>
        <Link to="/contests" className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#10662A]">
          Explore Contest
        </Link>
      </div>
    </div>
  );
}

export function ContestHomeBanner({ feed }: { feed: PublicContestFeed }) {
  const contest = feed.items[0];
  useEffect(() => {
    if (!contest || feed.promo.banner_enabled === false) return;
    recordContestVisit("/", contest.slug, "website", "banner_impression");
  }, [contest, feed.promo.banner_enabled]);
  if (!contest || feed.promo.banner_enabled === false) return null;
  const destinations = ["Kerala", "Phuket/Krabi", "Tashkent", "Singapore"];
  return (
    <section className="relative overflow-hidden bg-[#0b3d1c] text-white">
      <div className="contest-plane pointer-events-none absolute right-10 top-8 text-3xl" aria-hidden>
        ✈
      </div>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <img src="/rupeediallogo.png" alt="RupeeDial" className="h-10 w-auto rounded bg-white/90 p-1" />
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#B0E9B2]">Channel Partner Contest</p>
          <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">{contest.title.replace(" — Secured Loans", "").replace(" — Used Car Loans", "")}</h2>
          <p className="mt-2 text-lg text-[#E8F7EC]">{contest.tagline || "Dream. Perform. Explore."}</p>
          <p className="mt-2 text-sm text-white/80">
            {prettyDate(contest.start_on)} – {prettyDate(contest.end_on)}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/contests" className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#10662A]">
              Explore Contest
            </Link>
            <Link to="/partner-login?src=contest" className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-bold">
              Become a Partner
            </Link>
            <a href={CRM_APP_URL} className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-bold">
              Existing Partner Login
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2 flex items-center justify-center rounded-3xl bg-white/10 p-4">
            <img src="/contest-trophy.png" alt="" className="contest-trophy-bob h-28 w-28 object-contain" />
          </div>
          {destinations.map((name) => (
            <div key={name} className="rounded-2xl bg-white/10 px-4 py-5 text-center text-sm font-semibold">
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContestPopup({ feed }: { feed: PublicContestFeed }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const contest = feed.items[0];
  const blocked = BLOCKED_POPUP.some((path) => location.pathname.startsWith(path));
  const allowedPage = (feed.promo.popup_pages || []).some((path) => (path === "/" ? location.pathname === "/" : location.pathname.startsWith(path)));

  useEffect(() => {
    if (!contest || !feed.promo.popup_enabled || blocked || !allowedPage) return;
    const key = "rd-contest-popup-at";
    const last = Number(localStorage.getItem(key) || 0);
    const wait = Math.max(1, feed.promo.popup_frequency_hours || 24) * 3600000;
    if (last && Date.now() - last < wait) return;
    const timer = window.setTimeout(() => {
      setOpen(true);
      recordContestVisit(location.pathname, contest.slug, "website", "popup_impression");
    }, Math.max(0, feed.promo.popup_delay_seconds || 5) * 1000);
    return () => window.clearTimeout(timer);
  }, [allowedPage, blocked, contest, feed.promo.popup_delay_seconds, feed.promo.popup_enabled, feed.promo.popup_frequency_hours]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    localStorage.setItem("rd-contest-popup-at", String(Date.now()));
    if (contest) recordContestVisit(location.pathname, contest.slug, "website", "popup_dismiss");
    setOpen(false);
  }

  const countdown = useMemo(() => countdownParts(contest?.end_on || ""), [contest?.end_on]);
  if (!open || !contest) return null;

  return (
    <div className="fixed inset-0 z-[140] grid place-items-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-labelledby="contest-popup-title">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
        <button ref={closeRef} type="button" onClick={close} className="absolute right-3 top-3 rounded-full bg-[#E8F7EC] p-2 text-[#10662A]" aria-label="Close contest popup">
          <X className="size-4" />
        </button>
        <div className="bg-[#0b3d1c] px-6 py-8 text-center text-white">
          <img src="/contest-trophy.png" alt="" className="contest-trophy-bob mx-auto h-20 w-20 object-contain" />
          <h2 id="contest-popup-title" className="mt-3 text-2xl font-extrabold text-white">
            {contest.title}
          </h2>
          <p className="mt-2 text-sm text-[#E8F7EC]">{contest.tagline}</p>
          <p className="mt-3 text-sm">
            {countdown.days}d {countdown.hours}h {countdown.minutes}m left
          </p>
        </div>
        <div className="grid grid-cols-4 gap-2 px-6 py-4 text-center text-xs font-semibold text-[#390A5D]">
          {["Kerala", "Phuket/Krabi", "Tashkent", "Singapore"].map((name) => (
            <div key={name} className="rounded-xl bg-[#E8F7EC] px-2 py-3">
              {name}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-3 px-6 pb-6">
          <Link to="/contests" onClick={close} className="rounded-full bg-[#10662A] px-5 py-2.5 text-sm font-bold text-white">
            Explore Rewards
          </Link>
          <Link to="/partner-login?src=contest" onClick={close} className="rounded-full border border-[#10662A] px-5 py-2.5 text-sm font-bold text-[#10662A]">
            Become a Partner
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ContestFloatingTrophy({ feed }: { feed: PublicContestFeed }) {
  if (!feed.published || !feed.promo.floating_trophy) return null;
  return (
    <Link
      to="/contests"
      className="fixed bottom-24 right-5 z-[115] grid size-14 place-items-center rounded-full bg-[#10662A] shadow-lg"
      aria-label="Open contests and rewards"
    >
      <img src="/contest-trophy.png" alt="" className="contest-trophy-bob h-9 w-9 object-contain" />
    </Link>
  );
}

export function ContestVisitTracker({ slug = "" }: { slug?: string }) {
  const location = useLocation();
  useEffect(() => {
    recordContestVisit(location.pathname, slug, new URLSearchParams(location.search).get("src") || "website");
  }, [location.pathname, location.search, slug]);
  return null;
}
