import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ContestVisitTracker } from "../components/contest/ContestPromo";
import { CRM_APP_URL } from "../data/partnerPlans";
import {
  countdownParts,
  inr,
  loadContestShowcase,
  loadPublicContests,
  prettyDate,
  type PublicContest,
} from "../lib/publicContests";

const FAQS = [
  { q: "Who can participate?", a: "Approved RupeeDial DSA and affiliate partners with eligible disbursed business." },
  { q: "How is qualification calculated?", a: "Qualification uses CRM disbursement records in the contest window after PDD clearance." },
  { q: "When are winners announced?", a: "Winner announcement follows the published contest calendar after admin approval." },
];

export default function ContestsPage() {
  const { slug } = useParams();
  const [items, setItems] = useState<PublicContest[]>([]);
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Contests & Rewards — RupeeDial";
    loadPublicContests()
      .then(async (feed) => {
        const rows = feed.items.length ? feed.items : (await loadContestShowcase()).items;
        setItems(rows);
        if (slug) {
          const index = rows.findIndex((item) => item.slug === slug);
          if (index >= 0) setActive(index);
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const contest = items[active];
  const countdown = useMemo(() => countdownParts(contest?.end_on || ""), [contest?.end_on]);
  const destinations = Array.from(new Set((contest?.slabs || []).map((slab) => slab.reward_destination).filter(Boolean)));

  return (
    <main className="bg-white">
      <ContestVisitTracker slug={contest?.slug || slug || ""} />
      {loading ? <p className="px-4 py-16 text-center text-[#5c4d72]">Loading contest details…</p> : null}
      {!loading && !contest ? (
        <section className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="text-3xl font-extrabold text-[#390A5D]">Contests & Rewards</h1>
          <p className="mt-3 text-[#5c4d72]">Contest details appear here after authorized publish.</p>
          <Link to="/partner-login" className="mt-6 inline-flex rounded-full bg-[#10662A] px-5 py-2.5 text-sm font-bold text-white">
            Become a Partner
          </Link>
        </section>
      ) : null}
      {contest ? (
        <>
          <section className="relative overflow-hidden bg-[#0b3d1c] text-white">
            <div className="contest-plane pointer-events-none absolute right-8 top-10 text-4xl" aria-hidden>
              ✈
            </div>
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <img src="/rupeediallogo.png" alt="RupeeDial" className="h-10 rounded bg-white/90 p-1" />
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#B0E9B2]">Dream. Perform. Explore. · Demo preview</p>
                <h1 className="mt-2 text-4xl font-extrabold text-white">{contest.title}</h1>
                <p className="mt-3 text-lg text-[#E8F7EC]">{contest.tagline}</p>
                <p className="mt-2 text-sm">
                  {prettyDate(contest.start_on)} – {prettyDate(contest.end_on)}
                </p>
                <div className="mt-5 flex gap-3 text-center">
                  {[
                    [countdown.days, "Days"],
                    [countdown.hours, "Hours"],
                    [countdown.minutes, "Minutes"],
                  ].map(([value, label]) => (
                    <div key={String(label)} className="rounded-2xl bg-white/10 px-4 py-3">
                      <div className="text-2xl font-extrabold">{value}</div>
                      <div className="text-xs uppercase tracking-wide">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <img src="/contest-trophy.png" alt="" className="contest-trophy-bob mx-auto h-48 w-48 object-contain" />
            </div>
          </section>

          <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 py-6">
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(index)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${index === active ? "bg-[#10662A] text-white" : "bg-[#E8F7EC] text-[#10662A]"}`}
              >
                {item.title.includes("Used Car") ? "Used Car Loan Contest" : "Secured Loan Contest"}
              </button>
            ))}
          </div>

          <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-8 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((name) => (
              <div key={name} className="rounded-3xl bg-[#E8F7EC] p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-[#10662A]">Destination</p>
                <h2 className="mt-2 text-xl font-extrabold text-[#390A5D]">{name}</h2>
                <p className="mt-2 text-sm text-[#5c4d72]">{contest.travel_package}</p>
              </div>
            ))}
          </section>

          <section className="mx-auto max-w-6xl px-4 pb-10">
            <h2 className="text-2xl font-extrabold text-[#390A5D]">Reward slabs</h2>
            <div className="mt-4 grid gap-3">
              {contest.slabs.map((slab) => (
                <div key={slab.label} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d8ecdd] px-4 py-3">
                  <div>
                    <p className="font-bold text-[#390A5D]">
                      {slab.reward_destination} · {slab.reward_title}
                    </p>
                    <p className="text-sm text-[#5c4d72]">
                      {slab.reward_kind === "voucher"
                        ? `${inr(slab.min_value)}–${inr(slab.max_value)} · voucher ${inr(slab.voucher_amount)}`
                        : `${inr(slab.target_value)} · ${slab.travellers || 1} traveller${(slab.travellers || 1) === 1 ? "" : "s"}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-10 md:grid-cols-2">
            <div className="rounded-3xl border border-[#d8ecdd] p-5">
              <h2 className="text-xl font-extrabold text-[#390A5D]">Eligibility and qualification</h2>
              <ul className="mt-3 space-y-2 text-sm text-[#5c4d72]">
                <li>Eligible products: {(contest.products || []).join(", ")}</li>
                <li>Qualification uses disbursed business in the contest window.</li>
                <li>{contest.require_pdd ? `PDD clearance by ${prettyDate(contest.pdd_deadline)}.` : "PDD is not required."}</li>
                <li>Winner announcement: {prettyDate(contest.winner_announce_on)}</li>
                <li>
                  Travel: {prettyDate(contest.travel_start)} – {prettyDate(contest.travel_end)}
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-[#d8ecdd] p-5">
              <h2 className="text-xl font-extrabold text-[#390A5D]">Terms and conditions</h2>
              <p className="mt-3 whitespace-pre-wrap text-sm text-[#5c4d72]">{contest.terms}</p>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-4 pb-10">
            <h2 className="text-2xl font-extrabold text-[#390A5D]">Frequently asked questions</h2>
            <div className="mt-4 space-y-3">
              {FAQS.map((item) => (
                <div key={item.q} className="rounded-2xl bg-[#F5FFF8] p-4">
                  <p className="font-bold text-[#390A5D]">{item.q}</p>
                  <p className="mt-1 text-sm text-[#5c4d72]">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-[#E8F7EC] px-4 py-10 text-center">
            <h2 className="text-2xl font-extrabold text-[#390A5D]">Ready to compete?</h2>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link to={`/partner-login?src=contest&contest=${contest.slug}`} className="rounded-full bg-[#10662A] px-5 py-2.5 text-sm font-bold text-white">
                Become a Partner
              </Link>
              <a href={CRM_APP_URL} className="rounded-full border border-[#10662A] px-5 py-2.5 text-sm font-bold text-[#10662A]">
                Existing Partner Login
              </a>
            </div>
          </section>
        </>
      ) : null}
    </main>
  );
}
