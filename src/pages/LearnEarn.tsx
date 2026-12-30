import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle,
  Clock,
  GraduationCap,
  Headphones,
  HelpCircle,
  Home,
  IndianRupee,
  Landmark,
  MapPin,
  Phone,
  PlayCircle,
  Plus,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import {
  CATEGORY_LEAD_PRICES,
  CRM_API_URL,
  DEFAULT_COMMISSION_PERCENT,
  PAYOUT_MIN,
} from "../data/partnerPlans";

const LOAN_LEAD_PRICE = CATEGORY_LEAD_PRICES.find((c) => c.key === "loan")?.price ?? 149;

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const lakhLabel = (n: number) =>
  n >= 1_00_00_000
    ? `₹${(n / 1_00_00_000).toFixed(n % 1_00_00_000 === 0 ? 0 : 1)} Cr`
    : `₹${Math.round(n / 1_00_000)}L`;

const steps = [
  { step: "01", title: "Register Free", desc: "Sign up as a partner in under 5 minutes. No targets.", icon: BookOpen },
  { step: "02", title: "Learn & Get Tools", desc: "Product guides, referral link, visiting card and WhatsApp creatives.", icon: PlayCircle },
  { step: "03", title: "Work Leads", desc: "Refer your own customers or pick verified leads from LeadBoard.", icon: Share2 },
  { step: "04", title: "Earn on Disbursal", desc: "RupeeDial handles banks. You earn a share of every disbursed loan.", icon: Wallet },
];

const pillars = [
  { icon: BookOpen, title: "Learn Loan Products", desc: "Short modules on eligibility, documents, rates and bank policies for 20+ products." },
  { icon: Share2, title: "Refer With Confidence", desc: "Your own referral link, QR code and expert support for every lead you share." },
  { icon: Wallet, title: "Earn Transparently", desc: "Track leads, disbursals and payouts in your partner dashboard." },
];

const COURSE_INTROS = [
  { title: "Personal Loan Pro", category: "Loans", minutes: 64, lessons: 6, line: "Match a personal loan by income and CIBIL, then handle the rate question." },
  { title: "Business Loan Mastery", category: "Loans", minutes: 72, lessons: 6, line: "Unsecured business loan, working capital and MSME, without promising a sanction." },
  { title: "Home Loan Expert", category: "Loans", minutes: 95, lessons: 6, line: "New purchase, balance transfer and top-up, including valuation timelines." },
  { title: "LAP Specialist", category: "Loans", minutes: 80, lessons: 6, line: "Loan against property: ticket size, title checks and when it beats a business loan." },
  { title: "Health Insurance Advisor", category: "Insurance", minutes: 70, lessons: 6, line: "Sum insured, waiting period and family floater, aligned with IRDAI." },
  { title: "Credit Card Closer", category: "Credit Cards", minutes: 50, lessons: 6, line: "Pick the card for the spend pattern and cut avoidable rejections." },
  { title: "Compliance & Fair Lending", category: "Compliance", minutes: 40, lessons: 5, line: "Calling rules, customer data and the mis-selling lines a partner must not use." },
  { title: "Sales Fundamentals", category: "Sales", minutes: 55, lessons: 6, line: "Daily calls, a three-touch follow-up and where a file usually leaks." },
];

const products = [
  { id: "personal", label: "Personal Loan", ticket: 5_00_000, min: 50_000, max: 25_00_000 },
  { id: "home", label: "Home Loan", ticket: 50_00_000, min: 10_00_000, max: 2_00_00_000 },
  { id: "msme", label: "MSME / Business Loan", ticket: 20_00_000, min: 2_00_000, max: 1_00_00_000 },
  { id: "lap", label: "Loan Against Property", ticket: 40_00_000, min: 5_00_000, max: 2_00_00_000 },
  { id: "auto", label: "Auto Loan", ticket: 8_00_000, min: 1_00_000, max: 30_00_000 },
  { id: "mudra", label: "Mudra / Govt. Schemes", ticket: 5_00_000, min: 50_000, max: 20_00_000 },
] as const;

type ProductId = (typeof products)[number]["id"];

const scenarios: { title: string; product: ProductId; cases: number; approval: number; highlight?: boolean }[] = [
  { title: "Getting started", product: "personal", cases: 5, approval: 30 },
  { title: "Regular partner", product: "msme", cases: 10, approval: 30, highlight: true },
  { title: "Focused on big tickets", product: "home", cases: 20, approval: 30 },
];

const audiences = [
  { icon: GraduationCap, title: "Students", desc: "Flexible part-time income alongside studies." },
  { icon: Home, title: "Homemakers", desc: "Work from home with your phone and local network." },
  { icon: Briefcase, title: "Working Professionals", desc: "Use your contacts without quitting your job." },
  { icon: Smartphone, title: "Digital Creators", desc: "CAs, agents, influencers and community admins." },
  { icon: Users, title: "DSA / Agents", desc: "Expand your reach with RupeeDial's lender network." },
  { icon: MapPin, title: "Local Consultants", desc: "Property, insurance and tax advisors." },
];

const trainingModules = [
  "Personal & instant loan basics",
  "Home loan & balance transfer",
  "MSME, Mudra & working capital",
  "LAP, auto & education loans",
  "Credit cards & insurance referrals",
  "Lead quality & CIBIL tips",
];

const testimonials = [
  {
    name: "Ravi Sharma",
    city: "New Delhi",
    text: "I started with zero finance background. The training helped me understand home loans and close my first cases.",
    initial: "R",
  },
  {
    name: "Neha Verma",
    city: "Mumbai",
    text: "No field visits — I refer from my CA client base. Payouts are transparent and I can track every case.",
    initial: "N",
    featured: true,
  },
  {
    name: "Amit Singh",
    city: "Lucknow",
    text: "Good side income. RupeeDial's team handles bank follow-ups completely.",
    initial: "A",
  },
];

const trustStats = [
  { value: "10,000+", label: "Active Partners" },
  { value: "50+", label: "Lender Tie-ups" },
  { value: "16+ Yrs", label: "Team Experience" },
  { value: "4.8★", label: "Partner Rating" },
];

const benefits = [
  { icon: IndianRupee, title: "Free Registration" },
  { icon: BarChart3, title: "Live Lead Dashboard" },
  { icon: Landmark, title: "Direct Bank Payout" },
  { icon: Headphones, title: "Partner Support" },
  { icon: ShieldCheck, title: "KYC-verified Partners" },
];

const eyebrow =
  "inline-flex items-center gap-1.5 rounded-full border border-[#10662A]/15 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10662A] shadow-sm";
const heading = "mt-3 text-[26px] font-bold tracking-tight text-[#10662A] sm:text-[32px]";
const sub = "mx-auto mt-2 max-w-2xl text-sm text-[#5c4d72] sm:text-[15px]";
const card =
  "group relative rounded-2xl border border-[#e2efe6] bg-white shadow-[0_10px_30px_rgba(16,102,42,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#10662A]/30 hover:shadow-[0_18px_40px_rgba(16,102,42,0.14)]";
const accent =
  "absolute inset-x-6 top-0 h-[3px] rounded-b-full bg-gradient-to-r from-[#10662A] via-[#2a9d4f] to-[#10662A] opacity-0 transition group-hover:opacity-100";

function SectionHead({ icon: Icon, label, title, subtitle }: { icon: typeof Star; label: string; title: string; subtitle?: string }) {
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

function monthlyEarning(ticket: number, cases: number, approval: number, ratePct: number) {
  const disbursals = (cases * approval) / 100;
  return { disbursals, earning: disbursals * ticket * (ratePct / 100) };
}

export default function LearnEarn() {
  const [ratePct, setRatePct] = useState(DEFAULT_COMMISSION_PERCENT);
  const [productId, setProductId] = useState<ProductId>("msme");
  const [ticket, setTicket] = useState<number>(20_00_000);
  const [cases, setCases] = useState(10);
  const [approval, setApproval] = useState(30);
  const [buyLeads, setBuyLeads] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    document.title = "Learn & Earn Program | Become RupeeDial Partner & Earn Commission";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      "content",
      "Join RupeeDial Learn & Earn — free partner registration. Refer loans, learn products, track earnings and get paid on every disbursed loan."
    );
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", "https://rupeedial.com/learn&earn");
  }, []);

  useEffect(() => {
    let alive = true;
    fetch(`${CRM_API_URL}/api/public/plans`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const pct = Number(d?.commission_percent);
        if (alive && Number.isFinite(pct) && pct > 0) setRatePct(pct);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const product = products.find((p) => p.id === productId) ?? products[0];

  const calc = useMemo(() => {
    const { disbursals, earning } = monthlyEarning(ticket, cases, approval, ratePct);
    const leadCost = buyLeads ? cases * LOAN_LEAD_PRICE : 0;
    return { disbursals, earning, leadCost, net: earning - leadCost };
  }, [ticket, cases, approval, ratePct, buyLeads]);

  const pickProduct = (id: ProductId) => {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    setProductId(id);
    setTicket(p.ticket);
  };

  const faqs = [
    {
      q: "Is there any fee to join Learn & Earn?",
      a: `Registration is free. You can refer your own customers at no cost. Buying verified leads from LeadBoard (from ${inr(LOAN_LEAD_PRICE)} per lead) and paid CRM plans are optional.`,
    },
    {
      q: "How is my commission calculated?",
      a: "You earn your share of the lender payout sheet for that product, only after the loan is disbursed. The amount is saved on the case and shown in your partner dashboard. Nothing is paid on rejected or pending cases.",
    },
    {
      q: "When and how do I get paid?",
      a: `Once a case is marked disbursed, its commission shows in your partner dashboard. After KYC and bank details are added, you can raise a payout when your balance is ${inr(PAYOUT_MIN)} or more. It is paid to your bank account after admin review.`,
    },
    {
      q: "Do I need a finance license or DSA certificate?",
      a: "Referral partners don't need a license. Channel or franchise partners may need standard KYC and agreement signing.",
    },
    {
      q: "Which loan products can I refer?",
      a: "Personal, home, MSME, Mudra, LAP, auto, education, machinery, working capital, insurance and more.",
    },
    {
      q: "Will RupeeDial contact my customer directly?",
      a: "Yes — our loan experts handle eligibility, documentation and bank coordination. You stay updated on the status.",
    },
    {
      q: "Can I work from any city in India?",
      a: "Yes. The program is fully digital — refer customers pan-India from your phone or laptop.",
    },
  ];

  return (
    <main className="bg-white text-[#390A5D]">
      <section className="relative overflow-hidden border-b border-[#e2efe6] bg-gradient-to-br from-[#F5FFF8] via-white to-[#E8F7EC]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(#10662A0d_1px,transparent_1px),linear-gradient(90deg,#10662A0d_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 py-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#10662A]/15 bg-white/90 py-1 pl-1.5 pr-4 text-xs font-semibold text-[#10662A] shadow-sm">
                <span className="flex h-5 items-center gap-1 rounded-full bg-[#10662A] px-2 text-[10px] font-bold uppercase tracking-wide text-white">
                  <TrendingUp className="h-3 w-3" /> Partner
                </span>
                India&apos;s Growing Partner Program
              </span>
              <h1 className="mt-5 text-[2.1rem] font-extrabold leading-[1.1] tracking-tight text-[#390A5D] sm:text-5xl">
                Learn. Refer. <span className="text-[#10662A]">Earn More.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5c4d72]">
                Join RupeeDial&apos;s <strong className="text-[#390A5D]">Learn &amp; Earn</strong> program — refer loan
                applications across 50+ banks &amp; NBFCs and earn on every disbursed loan. Registration is free.
              </p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {["Free registration & training", "20+ loan & insurance products", "Partner support team", "Live lead & payout tracking"].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-[#390A5D]">
                    <CheckCircle className="h-4 w-4 shrink-0 text-[#10662A]" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link to="/partner-login" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10662A] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_34px_rgba(16,102,42,0.28)]">
                  Become a Partner <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#calculator" className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#10662A]/30 bg-white px-7 py-3.5 text-[15px] font-semibold text-[#10662A]">
                  <Calculator className="h-4 w-4" /> Calculate Earnings
                </a>
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 text-[#10662A]" /> KYC-verified partners · Payout direct to your bank
              </p>
            </div>

            <div className="rounded-[1.7rem] border border-[#d8ecdd] bg-white p-6 shadow-[0_24px_60px_rgba(16,102,42,0.12)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10662A]">Program at a glance</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {trustStats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-[#e2efe6] bg-[#f6fbf7] p-4 text-center">
                    <p className="text-2xl font-extrabold text-[#10662A]">{s.value}</p>
                    <p className="mt-1 text-[11px] font-medium text-slate-500">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#14803a] to-[#0B3F1A] p-5 text-white">
                <p className="text-xs text-white/80">Your payout on every disbursed loan</p>
                <p className="mt-1 text-3xl font-extrabold tracking-tight">On your dashboard</p>
                <p className="mt-1 text-xs text-white/75">Paid only after disbursal · minimum payout {inr(PAYOUT_MIN)}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold text-[#10662A]">
                {["No targets", "Work anywhere", "Pan-India"].map((t) => (
                  <span key={t} className="rounded-full border border-[#10662A]/15 bg-[#E8F7EC] px-3 py-1">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            icon={Sparkles}
            label="The program"
            title="What is Learn & Earn?"
            subtitle="A digital partner program where you learn loan products, refer customers to RupeeDial, and earn commission on successful disbursals."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className={`${card} overflow-hidden p-6`}>
                <div className={accent} aria-hidden />
                <span className="pointer-events-none absolute right-4 top-2 text-6xl font-extrabold text-[#10662A]/[0.06]">0{i + 1}</span>
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#10662A] text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#10662A]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="bg-white px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            icon={BookOpen}
            label="Courses"
            title="What you can learn"
            subtitle="A short look at each course. The lessons and the quiz open only after you sign in."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COURSE_INTROS.map((course) => (
              <article key={course.title} className="rounded-2xl border border-[#e2efe6] bg-white p-5 shadow-[0_10px_30px_rgba(16,102,42,0.05)]">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#10662A]">{course.category}</p>
                <h3 className="mt-2 font-bold text-[#390A5D]">{course.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{course.line}</p>
                <p className="mt-3 text-xs font-semibold text-slate-500">{course.minutes} min · {course.lessons} lessons</p>
              </article>
            ))}
          </div>
          <div className="mt-6 text-center">
            <a href="https://crm.rupeedial.com/auth?next=/dashboard/learn" className="inline-flex items-center gap-2 rounded-xl bg-[#10662A] px-6 py-3 text-sm font-semibold text-white">
              Login to learn <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-[#f3faf5] px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <SectionHead icon={TrendingUp} label="4 simple steps" title="How It Works" subtitle="Start earning in four simple steps" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ step, title, desc, icon: Icon }) => (
              <div key={step} className={`${card} p-6 text-center`}>
                <div className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-[#10662A] shadow-sm ring-1 ring-[#e2efe6]">
                  <Icon className="h-6 w-6" />
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-[#10662A] text-[10px] font-bold text-white">{step}</span>
                </div>
                <h3 className="mt-4 font-bold text-[#10662A]">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="calculator" className="scroll-mt-24 px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            icon={Calculator}
            label="Earnings calculator"
            title="How Much Can You Earn?"
            subtitle="The figure follows the lender payout sheet for that product. It depends on loan size, how many cases you refer, and how many get disbursed."
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <div className="rounded-2xl border border-[#e2efe6] bg-white p-6 shadow-[0_10px_30px_rgba(16,102,42,0.07)] md:p-8">
              <p className="text-sm font-semibold text-[#390A5D]">Loan product</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {products.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => pickProduct(p.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${productId === p.id ? "border-[#10662A] bg-[#10662A] text-white" : "border-[#10662A]/15 bg-white text-[#10662A]"}`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              {[
                {
                  label: "Average loan amount",
                  value: inr(ticket),
                  input: <input type="range" min={product.min} max={product.max} step={product.min} value={ticket} onChange={(e) => setTicket(Number(e.target.value))} className="w-full accent-[#10662A]" />,
                  hint: [lakhLabel(product.min), lakhLabel(product.max)],
                },
                {
                  label: "Cases you refer per month",
                  value: String(cases),
                  input: <input type="range" min={1} max={50} value={cases} onChange={(e) => setCases(Number(e.target.value))} className="w-full accent-[#10662A]" />,
                  hint: ["1", "50"],
                },
                {
                  label: "Approval rate",
                  value: `${approval}%`,
                  input: <input type="range" min={10} max={80} step={5} value={approval} onChange={(e) => setApproval(Number(e.target.value))} className="w-full accent-[#10662A]" />,
                  hint: ["10%", "80%"],
                },
              ].map((f) => (
                <div key={f.label} className="mt-5">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-sm font-semibold text-[#390A5D]">{f.label}</p>
                    <p className="rounded-lg bg-[#E8F7EC] px-2.5 py-1 text-sm font-bold text-[#10662A]">{f.value}</p>
                  </div>
                  {f.input}
                  <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                    <span>{f.hint[0]}</span>
                    <span>{f.hint[1]}</span>
                  </div>
                </div>
              ))}
              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-[#e2efe6] bg-[#f6fbf7] p-3">
                <input type="checkbox" checked={buyLeads} onChange={(e) => setBuyLeads(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#10662A]" />
                <span className="text-xs text-[#5c4d72]">
                  <span className="font-semibold text-[#390A5D]">I&apos;ll buy these leads from LeadBoard</span> — subtract lead cost ({inr(LOAN_LEAD_PRICE)} per loan lead). Leave unticked if you refer your own customers.
                </span>
              </label>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-[#14803a] via-[#10662A] to-[#0B3F1A] p-6 text-white md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Estimated monthly earnings</p>
              <p className="mt-2 text-4xl font-extrabold tracking-tight">{inr(Math.max(calc.net, 0))}</p>
              <p className="mt-1 text-xs text-white/70">{buyLeads ? "after lead cost" : "indicative payout"}</p>
              <div className="mt-5 space-y-3 rounded-xl bg-white/10 p-4 text-sm">
                <Row label="Cases referred" value={String(cases)} />
                <Row label={`Disbursed (${approval}%)`} value={Number(calc.disbursals.toFixed(1)).toString()} />
                <Row label="Disbursed amount" value={inr(calc.disbursals * ticket)} />
                <Row label="Indicative payout" value={inr(calc.earning)} />
                {buyLeads && <Row label="Lead cost" value={`− ${inr(calc.leadCost)}`} />}
              </div>
              <p className="mt-4 text-xs text-white/75">Yearly at this pace: <span className="font-semibold text-white">{inr(Math.max(calc.net, 0) * 12)}</span></p>
              <Link to="/partner-login" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#10662A]">
                Start earning <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {scenarios.map((s) => {
              const p = products.find((x) => x.id === s.product) ?? products[0];
              const { disbursals, earning } = monthlyEarning(p.ticket, s.cases, s.approval, ratePct);
              return (
                <div key={s.title} className={s.highlight ? "relative rounded-2xl border border-[#10662A] bg-white p-6 shadow-[0_18px_40px_rgba(16,102,42,0.14)]" : `${card} p-6`}>
                  {s.highlight && <span className="absolute -top-3 left-6 rounded-full bg-[#10662A] px-3 py-0.5 text-[10px] font-semibold text-white">Example</span>}
                  <p className="text-sm font-bold text-[#390A5D]">{s.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{s.cases} {p.label.toLowerCase()} cases × avg {lakhLabel(p.ticket)} · {s.approval}% approved</p>
                  <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#10662A]">{inr(earning)}</p>
                  <p className="mt-1 text-xs text-slate-400">per month · {Number(disbursals.toFixed(1))} disbursals</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#f3faf5] px-4 py-12">
        <div className="mx-auto max-w-5xl">
          <SectionHead
            icon={IndianRupee}
            label="Commission structure"
            title="Payout on every product"
            subtitle="You are paid after the loan is disbursed. The amount comes from that product's lender sheet and shows in your dashboard. Examples use a typical loan size."
          />
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#e2efe6] bg-white shadow-[0_10px_30px_rgba(16,102,42,0.07)]">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="bg-[#10662A] text-white">
                  <th className="px-5 py-3 text-left font-semibold">Loan product</th>
                  <th className="px-5 py-3 text-left font-semibold">Typical loan</th>
                  <th className="px-5 py-3 text-left font-semibold">When you are paid</th>
                  <th className="px-5 py-3 text-right font-semibold">Indicative payout</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-t border-[#eef5f0]">
                    <td className="px-5 py-3 font-semibold text-[#390A5D]">{p.label}</td>
                    <td className="px-5 py-3 text-slate-600">{inr(p.ticket)}</td>
                    <td className="px-5 py-3 text-slate-600">After disbursal</td>
                    <td className="px-5 py-3 text-right font-extrabold text-[#10662A]">{inr(p.ticket * (ratePct / 100))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mx-auto mt-5 grid max-w-4xl gap-3 sm:grid-cols-3">
            {[
              { icon: BadgeCheck, text: "Paid only on disbursed loans" },
              { icon: Wallet, text: `Withdraw from ${inr(PAYOUT_MIN)} balance` },
              { icon: Landmark, text: "KYC + bank details needed for payout" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 rounded-xl border border-[#e2efe6] bg-white px-4 py-3 text-xs font-medium text-[#390A5D]">
                <Icon className="h-4 w-4 shrink-0 text-[#10662A]" /> {text}
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-[11px] text-slate-500">The payout on a case is the one saved in your dashboard when the loan is disbursed.</p>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
          <div>
            <span className={eyebrow}><GraduationCap className="h-3 w-3" /> Free training</span>
            <h2 className="mt-3 text-[26px] font-bold leading-tight tracking-tight text-[#10662A] sm:text-[32px]">Free Training &amp; Resources</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5c4d72]">Every partner gets structured learning — no prior finance experience needed. Complete modules and start referring with confidence.</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {trainingModules.map((m) => (
                <li key={m} className="flex items-start gap-2.5 rounded-xl border border-[#e2efe6] bg-white px-3 py-2.5 text-sm text-[#390A5D]">
                  <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#10662A]" /> {m}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#e2efe6] bg-white p-6 shadow-[0_18px_40px_rgba(16,102,42,0.1)]">
            <div className="flex items-center gap-3 border-b border-[#eef5f0] pb-4">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#10662A] text-white"><BookOpen className="h-5 w-5" /></div>
              <div>
                <p className="font-semibold text-[#10662A]">Partner Learning Hub</p>
                <p className="text-xs text-slate-500">Included free with registration</p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {["Product knowledge videos", "WhatsApp & social creatives", "Eligibility cheat-sheets", "Lead status notifications"].map((label) => (
                <div key={label} className="flex items-center justify-between rounded-xl bg-[#f6fbf7] px-4 py-3">
                  <span className="text-sm text-[#390A5D]">{label}</span>
                  <CheckCircle className="h-4 w-4 text-[#10662A]" />
                </div>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-500"><Clock className="h-3.5 w-3.5" /> Average onboarding time: under 24 hours</p>
          </div>
        </div>
      </section>

      <section className="bg-[#f3faf5] px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <SectionHead icon={Star} label="Partner stories" title="Partner Success Stories" subtitle="What our partners say about working with RupeeDial." />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className={t.featured ? "rounded-2xl bg-gradient-to-br from-[#14803a] to-[#0B3F1A] p-6 text-white" : `${card} p-6`}>
                <div className={`flex gap-0.5 ${t.featured ? "text-amber-300" : "text-amber-400"}`}>
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className={`mt-3 text-[15px] leading-relaxed ${t.featured ? "text-white/95" : "text-gray-700"}`}>&ldquo;{t.text}&rdquo;</p>
                <div className={`mt-5 flex items-center gap-3 border-t pt-4 ${t.featured ? "border-white/20" : "border-[#eef5f0]"}`}>
                  <div className={`grid h-11 w-11 place-items-center rounded-full text-sm font-bold ${t.featured ? "bg-white text-[#10662A]" : "bg-[#10662A] text-white"}`}>{t.initial}</div>
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className={`flex items-center gap-1 text-xs ${t.featured ? "text-white/75" : "text-slate-500"}`}><MapPin className="h-3 w-3" /> {t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <SectionHead icon={Users} label="Who can join" title="Who Can Join?" subtitle="No license required · No field work · No sales targets" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map(({ icon: Icon, title, desc }) => (
              <div key={title} className={`${card} flex gap-4 p-5`}>
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#E8F7EC] text-[#10662A]"><Icon className="h-5 w-5" /></div>
                <div>
                  <h3 className="font-bold text-[#10662A]">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-gradient-to-br from-[#14803a] via-[#10662A] to-[#0B3F1A] px-6 py-8 text-center text-white sm:px-10">
          <h2 className="text-[26px] font-bold tracking-tight sm:text-[30px]">Why Partners Trust RupeeDial</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-white/80">16+ years of lending expertise · Transparent payouts · Full case tracking</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {benefits.map(({ icon: Icon, title }) => (
              <div key={title} className="rounded-2xl border border-white/20 bg-white/10 p-4">
                <Icon className="mx-auto h-5 w-5" />
                <p className="mt-2 text-xs font-semibold">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 pb-12">
        <div className="mx-auto max-w-3xl">
          <SectionHead icon={HelpCircle} label="FAQ" title="Frequently Asked Questions" />
          <div className="mt-6 space-y-2">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className={`rounded-2xl border bg-white ${open ? "border-[#10662A]/30 shadow-[0_10px_24px_rgba(16,102,42,0.08)]" : "border-[#e2efe6]"}`}>
                  <button type="button" onClick={() => setOpenFaq(open ? null : i)} className="flex w-full items-center gap-3 px-5 py-3.5 text-left">
                    <h3 className="flex-1 text-[15px] font-semibold text-[#390A5D]">{f.q}</h3>
                    <Plus className={`h-4 w-4 shrink-0 text-[#10662A] ${open ? "rotate-45" : ""}`} />
                  </button>
                  {open ? <p className="px-5 pb-4 text-sm leading-relaxed text-[#5c4d72]">{f.a}</p> : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#e9f6ed] px-4 py-12">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-[#e2efe6] bg-white p-8 text-center shadow-[0_18px_40px_rgba(16,102,42,0.1)]">
          <h2 className="text-[26px] font-extrabold tracking-tight text-[#10662A] md:text-4xl">Start Your Learn &amp; Earn Journey Today</h2>
          <p className="mx-auto mt-3 max-w-xl text-[#5c4d72]">Registration takes under 5 minutes. You are paid on every loan that gets disbursed.</p>
          <Link to="/partner-login" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#10662A] px-8 py-3.5 text-base font-semibold text-white">
            Become a Learn &amp; Earn Partner <ArrowRight className="h-5 w-5" />
          </Link>
          <p className="mt-5 text-xs text-slate-500">
            <Phone className="mr-1 inline h-3.5 w-3.5 text-[#10662A]" />
            Questions? Call <a href="tel:+917982953129" className="font-semibold text-[#10662A]">+91 79829 53129</a>
          </p>
        </div>
      </section>
    </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-white/75">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
