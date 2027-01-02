import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Trophy, X } from "lucide-react";
import { CRM_APP_URL } from "../../data/partnerPlans";
import {
  countdownParts,
  DEMO_SHOWCASE,
  inr,
  loadContestShowcase,
  loadPublicContests,
  prettyDate,
  recordContestVisit,
  type ContestShowcase,
  type PublicContestFeed,
} from "../../lib/publicContests";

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
  const [open, setOpen] = useState(true);
  const [showcase, setShowcase] = useState<ContestShowcase>(DEMO_SHOWCASE);
  const [slide, setSlide] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(true);
    setSlide(0);
    loadContestShowcase().then((data) => {
      setShowcase(data);
      recordContestVisit(location.pathname, data.items[0]?.slug || "", "website", "popup_impression");
    });
  }, [location.pathname]);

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
    if (showcase?.items[0]) recordContestVisit(location.pathname, showcase.items[0].slug, "website", "popup_dismiss");
    setOpen(false);
  }

  const cards = showcase?.hall || [];
  const visible = cards.slice(slide, slide + 4);
  const countdown = useMemo(() => countdownParts(showcase?.end_on || feed.items[0]?.end_on || "2027-03-31"), [feed.items, showcase?.end_on]);
  if (!open) return null;

  const destinations = showcase.destinations?.length ? showcase.destinations : ["Kerala", "Phuket/Krabi", "Tashkent", "Singapore"];

  return (
    <div className="fixed inset-0 z-[140] grid place-items-center bg-[#06180d]/72 p-3 backdrop-blur-[3px] sm:p-6" role="dialog" aria-modal="true" aria-labelledby="contest-popup-title">
      <div className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[32px] bg-white shadow-[0_40px_100px_rgba(57,10,93,0.32)] ring-1 ring-white/50">
        <button ref={closeRef} type="button" onClick={close} className="absolute right-4 top-4 z-20 grid size-10 place-items-center rounded-full bg-white text-[#390A5D] shadow-lg ring-1 ring-[#d8ecdd]" aria-label="Close contest popup">
          <X className="size-4" />
        </button>
        <div className="relative overflow-hidden bg-[linear-gradient(135deg,#0b3d1c_0%,#10662A_46%,#390A5D_100%)] px-4 pb-6 pt-8 text-white sm:px-8">
          <div className="pointer-events-none absolute -left-10 top-8 h-36 w-36 rounded-full bg-white/10 blur-2xl" aria-hidden />
          <div className="pointer-events-none absolute -right-8 bottom-0 h-40 w-40 rounded-full bg-[#B0E9B2]/20 blur-2xl" aria-hidden />
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.32em] text-[#B0E9B2]">Hall of Fame</p>
          <h2 id="contest-popup-title" className="mt-2 text-center text-2xl font-extrabold text-white sm:text-4xl">
            {showcase.title}
          </h2>
          <p className="mt-2 text-center text-sm text-white/80">
            {showcase.tagline} · {prettyDate(showcase.start_on)} – {prettyDate(showcase.end_on)} · {countdown.days}d left
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {destinations.map((name) => (
              <span key={name} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wide">
                {name}
              </span>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-2">
            <button type="button" className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#10662A] shadow-md" onClick={() => setSlide((value) => Math.max(0, value - 1))} aria-label="Previous rewards">
              ‹
            </button>
            <div className="grid min-w-0 flex-1 grid-cols-2 gap-3 md:grid-cols-4">
              {(visible.length ? visible : cards.slice(0, 4)).map((card) => (
                <div key={`${card.contest}-${card.title}`} className="rounded-2xl border border-white/20 bg-white/95 p-3 text-center shadow-[0_12px_30px_rgba(6,24,13,0.18)]">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#F4FBF6] ring-1 ring-[#d8ecdd]">
                    <img src="/contest-trophy.png" alt="" className="contest-trophy-bob h-10 w-10 object-contain" />
                  </div>
                  <p className="mt-2 text-sm font-extrabold text-[#390A5D]">{card.name}</p>
                  <p className="text-xs font-semibold text-[#10662A]">{card.title}</p>
                  <p className="mt-1 text-[11px] text-[#5c4d72]">
                    {card.contest} · {inr(card.target_value)}
                    {card.travellers ? ` · ${card.travellers} traveller${card.travellers === 1 ? "" : "s"}` : ""}
                  </p>
                </div>
              ))}
            </div>
            <button type="button" className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#10662A] shadow-md" onClick={() => setSlide((value) => Math.min(Math.max(0, cards.length - 4), value + 1))} aria-label="Next rewards">
              ›
            </button>
          </div>
        </div>
        <div className="bg-[#F7F4FB] px-4 py-5 sm:px-8">
          <div className="grid gap-3 md:grid-cols-2">
            {(showcase.items || []).slice(0, 2).map((contest) => (
              <div key={contest.slug} className="overflow-hidden rounded-2xl border border-[#eadff3] bg-white shadow-sm">
                <div className="bg-[#390A5D] px-4 py-2.5 text-sm font-extrabold text-white">
                  {contest.title.includes("Used Car") ? "Used Car Loan Contest" : "Secured Loan Contest"}
                </div>
                <div className="divide-y divide-[#efe7f5]">
                  {(contest.slabs || []).slice(0, 4).map((slab) => (
                    <div key={slab.label} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                      <span className="font-semibold text-[#390A5D]">
                        {slab.reward_destination} · {slab.reward_title}
                      </span>
                      <span className="rounded-full bg-[#F4FBF6] px-2.5 py-0.5 text-xs font-extrabold text-[#10662A]">{inr(slab.target_value || slab.voucher_amount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-xs font-semibold text-[#5c4d72]">{showcase.message}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link to="/contests" onClick={close} className="rounded-full bg-[#10662A] px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(16,102,42,0.28)]">
              Explore Rewards
            </Link>
            <Link to="/partner-login?src=contest" onClick={close} className="rounded-full border border-[#390A5D]/15 bg-white px-5 py-2.5 text-sm font-bold text-[#390A5D]">
              Become a Partner
            </Link>
          </div>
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
