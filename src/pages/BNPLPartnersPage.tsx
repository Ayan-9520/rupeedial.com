import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Calculator,
  CheckCircle,
  ClipboardCheck,
  CreditCard,
  FileText,
  HelpCircle,
  Landmark,
  Layers,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Timer,
  UserCheck,
  Wallet,
  Zap,
} from "lucide-react";

import kissht from "../assets/bnpl/kissht.png";
import snapmint from "../assets/bnpl/Snapmint.png";
import lazypay from "../assets/bnpl/LazyPay.png";
import moneytap from "../assets/bnpl/MoneyTap.jfif";
import kreditbee from "../assets/bnpl/KreditBee.png";
import fibe from "../assets/bnpl/Fibe.png";

const ELIGIBILITY_LINK = "/bnpl-eligibility";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const platforms = [
  { name: "Kissht", logo: kissht, type: "Credit line", icon: Layers, bestFor: "Revolving credit line and EMI on purchases" },
  { name: "Snapmint", logo: snapmint, type: "BNPL / EMI", icon: ShoppingBag, bestFor: "EMI on online shopping without a credit card" },
  { name: "LazyPay", logo: lazypay, type: "Pay later + loans", icon: Zap, bestFor: "Pay-later at checkout and instant personal loans" },
  { name: "KreditBee", logo: kreditbee, type: "Personal loan", icon: Wallet, bestFor: "Quick small-ticket personal loans" },
  { name: "Fibe", logo: fibe, type: "Personal loan", icon: Smartphone, bestFor: "Instant loans for salaried professionals" },
  { name: "MoneyTap", logo: moneytap, type: "Credit line", icon: CreditCard, bestFor: "Personal line of credit, pay interest on what you use" },
];

const compareRows: { label: string; bnpl: string; loan: string; line: string }[] = [
  { label: "Best for", bnpl: "Small purchases at checkout", loan: "One-time need for a lump sum", line: "Repeated or uncertain needs" },
  { label: "How you get money", bnpl: "Merchant is paid, you pay later", loan: "Full amount to your bank account", line: "Withdraw from your limit anytime" },
  { label: "Repayment", bnpl: "Pay-later cycle or a few EMIs", loan: "Fixed monthly EMIs", line: "Repay what you used, limit refills" },
  { label: "Interest", bnpl: "Often none if paid on time; fees on EMI", loan: "On the full amount from day one", line: "Only on the amount you use" },
  { label: "Watch out for", bnpl: "Late fees and too many small dues", loan: "Processing fee and prepayment terms", line: "Annual or drawdown fees" },
];

const rbiPoints = [
  { icon: Landmark, title: "Money goes straight to your bank", desc: "Under RBI digital lending rules, the loan is disbursed by the regulated bank or NBFC directly into your own bank account." },
  { icon: FileText, title: "Key Fact Statement before you sign", desc: "The lender must show a KFS with the all-in annual cost (APR), fees and repayment schedule before you accept." },
  { icon: Timer, title: "Cooling-off period", desc: "You can exit the loan early within the cooling-off period by repaying the principal and proportionate cost, with no penalty." },
  { icon: ShieldCheck, title: "No access to your contacts or photos", desc: "Lending apps are not allowed to access your contacts, media or call logs. Limits can't be raised without your consent." },
];

const redFlags = [
  "Asks for an upfront fee before disbursal",
  "Lender name (bank / NBFC) is not shown in the app",
  "Wants access to contacts, photos or call logs",
  "No Key Fact Statement or loan agreement",
];

const faqs = [
  {
    q: "Is RupeeDial a lender or BNPL company?",
    a: "No. RupeeDial is a loan comparison and assistance platform. Loans and credit lines are given by RBI-registered banks and NBFCs, either directly or through the platforms listed here.",
  },
  {
    q: "Is Buy Now Pay Later really interest-free?",
    a: "Short pay-later cycles are often free if you pay on time. EMI plans, late payments and some credit lines carry interest or fees. Always check the APR in the Key Fact Statement.",
  },
  {
    q: "Does BNPL affect my CIBIL score?",
    a: "Yes. BNPL and instant loans are credit products and are reported to credit bureaus. Paying on time can build your score; missed payments lower it.",
  },
  {
    q: "What if I miss a payment?",
    a: "You may pay late fees and penal charges, and the missed payment is reported to credit bureaus. Talk to the lender early if you expect a delay.",
  },
  {
    q: "Which option should I choose?",
    a: "Use BNPL for small planned purchases, a personal loan for a one-time larger need, and a credit line if you need money in parts over time. Our experts can help you decide.",
  },
];

const eyebrow =
  "inline-flex items-center gap-1.5 rounded-full border border-[#10662A]/15 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10662A] shadow-sm";
const heading = "mt-4 text-[26px] font-bold tracking-tight text-[#10662A] sm:text-[34px]";
const sub = "mx-auto mt-2 max-w-2xl text-sm text-[#5c4d72] sm:text-[15px]";
const card =
  "group relative rounded-2xl border border-[#e2efe6] bg-white shadow-[0_10px_30px_rgba(16,102,42,0.07)] transition duration-300 hover:-translate-y-1.5 hover:border-[#10662A]/30 hover:shadow-[0_18px_40px_rgba(16,102,42,0.14)]";
const accent =
  "absolute inset-x-6 top-0 h-[3px] rounded-b-full bg-gradient-to-r from-[#10662A] via-[#2a9d4f] to-[#10662A] opacity-0 transition group-hover:opacity-100";

function SectionHead({ icon: Icon, label, title, subtitle }: { icon: typeof Sparkles; label: string; title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className={eyebrow}>
        <Icon className="h-3 w-3" /> {label}
      </span>
      <h2 className={heading}>{title}</h2>
      {subtitle && <p className={sub}>{subtitle}</p>}
    </div>
  );
}

export default function BNPLPartnersPage() {
  const [amount, setAmount] = useState(50_000);
  const [rate, setRate] = useState(24);
  const [months, setMonths] = useState(12);
  const [feePct, setFeePct] = useState(2);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    document.title = "BNPL & Instant Loan Partners | Compare Pay Later Options | RupeeDial";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      "content",
      "Compare Buy Now Pay Later, instant personal loans and credit lines from platforms like Kissht, Snapmint, LazyPay, KreditBee, Fibe and MoneyTap. EMI calculator and RBI safety tips."
    );
  }, []);

  const emi = useMemo(() => {
    const r = rate / 12 / 100;
    const e = r === 0 ? amount / months : (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    const total = e * months;
    const fee = (amount * feePct) / 100;
    return { e, interest: total - amount, fee, payable: total + fee };
  }, [amount, rate, months, feePct]);

  const sliders = [
    { label: "Amount", value: inr(amount), min: 2_000, max: 5_00_000, step: 1_000, v: amount, set: setAmount, hint: ["₹2K", "₹5L"] },
    { label: "Interest rate (p.a.)", value: `${rate}%`, min: 12, max: 36, step: 0.5, v: rate, set: setRate, hint: ["12%", "36%"] },
    { label: "Tenure", value: `${months} months`, min: 3, max: 36, step: 1, v: months, set: setMonths, hint: ["3 mo", "36 mo"] },
    { label: "Processing fee", value: `${feePct}%`, min: 0, max: 5, step: 0.5, v: feePct, set: setFeePct, hint: ["0%", "5%"] },
  ];

  return (
    <main className="bg-white text-[#390A5D]">
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative overflow-hidden border-b border-[#e2efe6] bg-gradient-to-br from-[#F5FFF8] via-white to-[#E8F7EC]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(#10662A0d_1px,transparent_1px),linear-gradient(90deg,#10662A0d_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
          aria-hidden
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-[#10662A]/[0.08] blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-[#B0E9B2]/50 blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div className="rd-rise min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#10662A]/15 bg-white/90 py-1 pl-1.5 pr-4 text-xs font-semibold text-[#10662A] shadow-sm">
                <span className="flex h-5 items-center gap-1 rounded-full bg-[#10662A] px-2 text-[10px] font-bold uppercase tracking-wide text-white">
                  <Zap className="h-3 w-3" /> BNPL
                </span>
                Pay later · Instant loans · Credit lines
              </span>

              <h1 className="mt-6 text-[2rem] font-extrabold leading-[1.1] tracking-tight text-[#390A5D] [overflow-wrap:anywhere] sm:text-5xl lg:text-[3.1rem]">
                Buy Now Pay Later &amp;{" "}
                <span className="bg-gradient-to-r from-[#10662A] via-[#1d8a43] to-[#10662A] bg-clip-text text-transparent">Instant Loan Partners</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5c4d72] md:text-lg">
                Compare pay-later plans, instant personal loans and credit lines from India&apos;s popular digital lending platforms. See the real
                cost before you borrow and apply with expert help.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  { icon: Smartphone, text: "100% digital" },
                  { icon: Wallet, text: "Small to ₹5L needs" },
                  { icon: ShieldCheck, text: "RBI-registered lenders" },
                ].map(({ icon: Icon, text }) => (
                  <span key={text} className="inline-flex items-center gap-1.5 rounded-full border border-[#e2efe6] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#390A5D] shadow-sm">
                    <span className="grid h-4 w-4 place-items-center rounded-full bg-[#10662A]/10">
                      <Icon className="h-2.5 w-2.5 text-[#10662A]" />
                    </span>
                    {text}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={ELIGIBILITY_LINK}
                  className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#14803a] via-[#10662A] to-[#0D4F20] px-7 py-4 text-[15px] font-semibold text-white shadow-[0_14px_34px_rgba(16,102,42,0.32)] transition hover:-translate-y-0.5"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative">Check Eligibility</span>
                  <ArrowRight className="relative h-4 w-4 transition group-hover:translate-x-0.5" />
                </Link>
                <a
                  href="#emi-calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#10662A]/30 bg-white px-7 py-4 text-[15px] font-semibold text-[#10662A] shadow-sm transition hover:-translate-y-0.5 hover:border-[#10662A] hover:bg-[#E8F7EC]"
                >
                  <Calculator className="h-4 w-4" /> Calculate EMI
                </a>
              </div>
            </div>

            <div className="rd-rise rd-rise-delay-2 relative">
              <div className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-[#10662A]/20 to-[#B0E9B2]/30 blur-2xl" aria-hidden />
              <div className="relative rounded-[1.75rem] bg-gradient-to-br from-[#10662A]/25 via-white to-[#B0E9B2]/60 p-[1.5px] shadow-[0_30px_70px_rgba(16,102,42,0.18)]">
                <div className="rounded-[1.7rem] bg-white/95 p-5 sm:p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10662A]">Platforms you can compare</p>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {platforms.map((p) => (
                      <div key={p.name} className="grid h-20 place-items-center rounded-2xl border border-[#e2efe6] bg-white p-3 transition hover:border-[#10662A]/30 hover:shadow-md">
                        <img src={p.logo} alt={p.name} className="max-h-10 max-w-full object-contain" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#f6fbf7] px-3 py-2.5 text-xs text-[#5c4d72]">
                    <BadgeCheck className="h-4 w-4 shrink-0 text-[#10662A]" />
                    Loans are issued by each platform&apos;s RBI-registered bank / NBFC partner.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ PLATFORMS ═══════════════ */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHead icon={Sparkles} label="Platforms" title="Pick the Right Platform for Your Need" subtitle="Each platform is built for a different kind of borrowing. Here's what each one is best at." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {platforms.map(({ name, logo, type, icon: Icon, bestFor }) => (
              <div key={name} className={`${card} flex flex-col p-6`}>
                <div className={accent} aria-hidden />
                <div className="flex items-start justify-between gap-3">
                  <div className="grid h-14 w-28 place-items-center rounded-xl border border-[#eef5f0] bg-white p-2">
                    <img src={logo} alt={name} loading="lazy" className="max-h-9 max-w-full object-contain" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F7EC] px-2.5 py-1 text-[11px] font-semibold text-[#10662A]">
                    <Icon className="h-3 w-3" /> {type}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#390A5D]">{name}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-600">{bestFor}</p>
                <Link to={`${ELIGIBILITY_LINK}?kind=${/line|credit/i.test(type) ? "line" : /personal/i.test(type) ? "instant" : "pay-later"}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#10662A] hover:underline">
                  Check eligibility <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-[11px] text-slate-500">
            Limits, rates and fees are decided by each lender based on your profile. Brand names and logos belong to their respective owners.
          </p>
        </div>
      </section>

      {/* ═══════════════ EMI CALCULATOR ═══════════════ */}
      <section id="emi-calculator" className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#f3faf5] via-white to-[#f3faf5] px-4 py-16 sm:py-20">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#10662A]/[0.06] blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-6xl">
          <SectionHead icon={Calculator} label="EMI calculator" title="Know the Real Cost Before You Borrow" subtitle="Instant loans usually cost more than bank loans. Check your EMI, interest and fees in seconds." />

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <div className="rounded-2xl border border-[#e2efe6] bg-white p-6 shadow-[0_10px_30px_rgba(16,102,42,0.07)] md:p-8">
              {sliders.map((s, i) => (
                <div key={s.label} className={i ? "mt-6" : ""}>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-sm font-semibold text-[#390A5D]">{s.label}</p>
                    <p className="rounded-lg bg-[#E8F7EC] px-2.5 py-1 text-sm font-bold text-[#10662A]">{s.value}</p>
                  </div>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={s.v}
                    onChange={(e) => s.set(Number(e.target.value))}
                    className="w-full accent-[#10662A]"
                    aria-label={s.label}
                  />
                  <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                    <span>{s.hint[0]}</span>
                    <span>{s.hint[1]}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#14803a] via-[#10662A] to-[#0B3F1A] p-6 text-white shadow-[0_24px_60px_rgba(16,102,42,0.28)] md:p-8">
              <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Monthly EMI</p>
                <p className="mt-2 text-4xl font-extrabold tracking-tight md:text-5xl">{inr(emi.e)}</p>
                <p className="mt-1 text-xs text-white/70">for {months} months</p>

                <div className="mt-6 space-y-3 rounded-xl bg-white/10 p-4 text-sm backdrop-blur-sm">
                  {[
                    ["Loan amount", inr(amount)],
                    ["Total interest", inr(emi.interest)],
                    [`Processing fee (${feePct}%)`, inr(emi.fee)],
                  ].map(([l, v]) => (
                    <div key={l} className="flex items-center justify-between gap-3">
                      <span className="text-white/75">{l}</span>
                      <span className="font-semibold">{v}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-3 border-t border-white/20 pt-3">
                    <span className="font-semibold">Total you pay</span>
                    <span className="text-lg font-extrabold">{inr(emi.payable)}</span>
                  </div>
                </div>

                <p className="mt-4 text-xs text-white/75">Fee shown is plus GST as applicable. The lender&apos;s Key Fact Statement shows the exact APR.</p>

                <Link
                  to={`${ELIGIBILITY_LINK}?kind=instant&amount=${amount}&rate=${rate}&months=${months}&fee=${feePct}`}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#10662A] transition hover:bg-[#E8F7EC]"
                >
                  Find my best offer <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ COMPARE ═══════════════ */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHead icon={Layers} label="Compare" title="BNPL vs Personal Loan vs Credit Line" subtitle="Three ways to borrow small amounts digitally — and when each one makes sense." />

          <div className="mt-10 hidden overflow-hidden rounded-2xl border border-[#e2efe6] bg-white shadow-[0_10px_30px_rgba(16,102,42,0.07)] md:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-[#14803a] to-[#0D4F20] text-white">
                  <th className="w-[19%] px-5 py-4 text-left font-semibold" />
                  {[
                    { icon: ShoppingBag, t: "Buy Now Pay Later" },
                    { icon: Wallet, t: "Instant Personal Loan" },
                    { icon: CreditCard, t: "Credit Line" },
                  ].map(({ icon: Icon, t }) => (
                    <th key={t} className="px-5 py-4 text-left font-semibold">
                      <span className="inline-flex items-center gap-2">
                        <Icon className="h-4 w-4" /> {t}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.label} className="border-t border-[#eef5f0] transition hover:bg-[#f6fbf7]">
                    <td className="px-5 py-4 font-semibold text-[#10662A]">{r.label}</td>
                    <td className="px-5 py-4 text-slate-600">{r.bnpl}</td>
                    <td className="px-5 py-4 text-slate-600">{r.loan}</td>
                    <td className="px-5 py-4 text-slate-600">{r.line}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-4 md:hidden">
            {(
              [
                { icon: ShoppingBag, t: "Buy Now Pay Later", k: "bnpl" },
                { icon: Wallet, t: "Instant Personal Loan", k: "loan" },
                { icon: CreditCard, t: "Credit Line", k: "line" },
              ] as const
            ).map(({ icon: Icon, t, k }) => (
              <div key={k} className="rounded-2xl border border-[#e2efe6] bg-white p-5 shadow-[0_10px_30px_rgba(16,102,42,0.07)]">
                <p className="flex items-center gap-2 font-bold text-[#10662A]">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#E8F7EC]">
                    <Icon className="h-4 w-4" />
                  </span>
                  {t}
                </p>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {compareRows.map((r) => (
                    <div key={r.label} className="grid grid-cols-[110px_1fr] gap-2">
                      <dt className="text-xs font-semibold text-slate-500">{r.label}</dt>
                      <dd className="text-slate-700">{r[k]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ ELIGIBILITY + DOCS ═══════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f3faf5] via-white to-[#f3faf5] px-4 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#e2efe6] bg-white p-6 shadow-[0_10px_30px_rgba(16,102,42,0.07)] md:p-8">
            <span className={eyebrow}>
              <UserCheck className="h-3 w-3" /> Eligibility
            </span>
            <h2 className="mt-4 text-2xl font-bold text-[#10662A]">Who Can Apply</h2>
            <p className="mt-1 text-sm text-[#5c4d72]">Typical criteria. Each lender has its own rules.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { t: "Age", v: "21 – 55 years" },
                { t: "Employment", v: "Salaried / self-employed" },
                { t: "Monthly income", v: "₹15,000+" },
                { t: "Credit score", v: "650+ preferred" },
              ].map((x) => (
                <div key={x.t} className="rounded-xl border border-[#eef5f0] bg-[#f6fbf7] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{x.t}</p>
                  <p className="mt-1 font-bold text-[#390A5D]">{x.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#e2efe6] bg-white p-6 shadow-[0_10px_30px_rgba(16,102,42,0.07)] md:p-8">
            <span className={eyebrow}>
              <ClipboardCheck className="h-3 w-3" /> Documents
            </span>
            <h2 className="mt-4 text-2xl font-bold text-[#10662A]">Keep These Ready</h2>
            <p className="mt-1 text-sm text-[#5c4d72]">Most of it is verified digitally — no branch visit.</p>
            <ul className="mt-6 space-y-3">
              {[
                { t: "PAN card", d: "Mandatory for credit check" },
                { t: "Aadhaar", d: "For e-KYC with OTP" },
                { t: "Income proof", d: "Salary slips or 3–6 months bank statement" },
                { t: "Bank account", d: "In your name, for disbursal and auto-debit" },
              ].map((x) => (
                <li key={x.t} className="flex items-start gap-3 rounded-xl border border-[#eef5f0] bg-[#f6fbf7] px-4 py-3">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#10662A]" />
                  <span className="text-sm">
                    <span className="font-semibold text-[#390A5D]">{x.t}</span>
                    <span className="text-slate-500"> — {x.d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══════════════ HOW IT WORKS ═══════════════ */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHead icon={Zap} label="4 simple steps" title="How It Works" />
          <div className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden border-t-2 border-dashed border-[#10662A]/20 lg:block" aria-hidden />
            {[
              { icon: UserCheck, t: "Check eligibility", d: "Share basic details on RupeeDial. It takes about 2 minutes." },
              { icon: Layers, t: "Compare options", d: "See which BNPL, loan or credit line fits your need and budget." },
              { icon: FileText, t: "KYC & e-sign", d: "Complete KYC, read the Key Fact Statement and e-sign with the lender." },
              { icon: Landmark, t: "Get funds", d: "Money is credited to your bank account or your limit is activated." },
            ].map(({ icon: Icon, t, d }, i) => (
              <div key={t} className={`${card} p-6 text-center`}>
                <div className={accent} aria-hidden />
                <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white text-[#10662A] shadow-[0_10px_24px_rgba(16,102,42,0.15)] ring-1 ring-[#e2efe6]">
                  <Icon className="h-7 w-7" />
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-[#10662A] text-[10px] font-bold text-white ring-2 ring-white">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-bold text-[#10662A]">{t}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ BORROW SAFELY ═══════════════ */}
      <section className="px-4 pb-16 sm:pb-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#14803a] via-[#10662A] to-[#0B3F1A] px-6 py-12 text-white shadow-[0_24px_60px_rgba(16,102,42,0.28)] sm:px-10">
          <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden />
          <div className="relative">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]">
                <ShieldCheck className="h-3 w-3" /> Borrow safely
              </span>
              <h2 className="mt-4 text-[26px] font-bold tracking-tight sm:text-[32px]">Your Rights Under RBI Digital Lending Rules</h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm text-white/80">Know these before you take any instant loan or pay-later plan.</p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {rbiPoints.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/15">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 font-semibold">{title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80">{desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-white p-5 text-[#390A5D] sm:p-6">
              <p className="flex items-center gap-2 font-bold text-red-600">
                <AlertTriangle className="h-5 w-5" /> Red flags — walk away if an app:
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {redFlags.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ FAQ ═══════════════ */}
      <section className="px-4 pb-16 sm:pb-20">
        <div className="mx-auto max-w-3xl">
          <SectionHead icon={HelpCircle} label="FAQ" title="Frequently Asked Questions" />
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={f.q}
                  className={`rounded-2xl border bg-white transition duration-300 ${
                    open ? "border-[#10662A]/30 shadow-[0_14px_34px_rgba(16,102,42,0.12)]" : "border-[#e2efe6] shadow-[0_6px_18px_rgba(16,102,42,0.05)] hover:border-[#10662A]/25"
                  }`}
                >
                  <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : i)} className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6">
                    <h3 className="flex-1 text-[15px] font-semibold text-[#390A5D]">{f.q}</h3>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition duration-300 ${
                        open ? "rotate-45 border-[#10662A] bg-[#10662A] text-white" : "border-[#10662A]/20 text-[#10662A]"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-[#5c4d72] sm:px-6">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA ═══════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#e9f6ed] px-4 py-16 sm:py-20">
        <div className="relative mx-auto max-w-4xl rounded-[2rem] border border-[#e2efe6] bg-white p-8 text-center shadow-[0_24px_60px_rgba(16,102,42,0.12)] md:p-12">
          <h2 className="text-[26px] font-extrabold tracking-tight text-[#10662A] md:text-4xl">Find Your Best Pay-Later or Instant Loan Option</h2>
          <p className="mx-auto mt-3 max-w-xl text-[#5c4d72]">Check eligibility in about 2 minutes. Our experts help you compare and apply — no advance fees.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to={ELIGIBILITY_LINK}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#14803a] via-[#10662A] to-[#0D4F20] px-8 py-4 font-semibold text-white shadow-[0_14px_34px_rgba(16,102,42,0.32)] transition hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Check Eligibility</span>
              <ArrowRight className="relative h-4 w-4" />
            </Link>
            <Link
              to="/expert"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#10662A]/30 bg-white px-8 py-4 font-semibold text-[#10662A] transition hover:border-[#10662A] hover:bg-[#E8F7EC]"
            >
              Talk to an Expert
            </Link>
          </div>

          <div className="mt-8 flex items-start gap-2 rounded-xl border border-[#e2efe6] bg-[#f6fbf7] p-4 text-left text-[11px] leading-relaxed text-slate-500">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#10662A]" />
            <p>
              RupeeDial is a loan comparison and assistance platform and does not lend directly. Loans and credit lines are provided by
              RBI-registered banks and NBFCs, and approval, limits, interest and fees are at their sole discretion. Calculator results are
              indicative.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
