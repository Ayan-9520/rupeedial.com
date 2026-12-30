import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  Car,
  CreditCard,
  Eye,
  FileCheck2,
  Handshake,
  HelpCircle,
  Home,
  Landmark,
  Layers,
  Lock,
  Phone,
  Plus,
  Rocket,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Umbrella,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import about from "../assets/images/about.png";
import sbi from "../assets/images/sbi.png";
import hdfc from "../assets/images/hdfc-b.png";
import icici from "../assets/images/icici.png";
import axis from "../assets/images/axis.png";
import kotak from "../assets/images/kotak.png";
import bob from "../assets/images/bob.png";
import pnb from "../assets/images/pnb.png";
import yes from "../assets/images/yes.png";
import bajaj from "../assets/images/bajaj.jpg";
import tcl from "../assets/images/tcl-logo.webp";

const stats = [
  { value: "16+ Yrs", label: "Industry experience" },
  { value: "50+", label: "Banks & NBFCs" },
  { value: "₹500Cr+", label: "Loans assisted" },
  { value: "10K+", label: "Happy customers" },
];

const products = [
  { label: "MSME Loan", path: "/msme-loan", icon: Building2 },
  { label: "Business Loan", path: "/business-loan", icon: Briefcase },
  { label: "Mudra Loan", path: "/mudra-loan", icon: Rocket },
  { label: "Home Loan", path: "/home-loan", icon: Home },
  { label: "Loan Against Property", path: "/lap-loan", icon: Landmark },
  { label: "Personal Loan", path: "/personal-loan", icon: Wallet },
  { label: "Auto Loan", path: "/auto-loan", icon: Car },
  { label: "Credit Cards", path: "/credit-cards", icon: CreditCard },
  { label: "Insurance", path: "/insurance", icon: Umbrella },
];

const differentiators = [
  { icon: Search, title: "Compare before you apply", desc: "See likely eligibility, rate and EMI across lenders that match your profile — before you share documents." },
  { icon: UserCheck, title: "Expert on every case", desc: "A loan expert reviews your case, picks suitable lenders and follows up with the bank until a decision." },
  { icon: FileCheck2, title: "Digital, low-paperwork", desc: "Apply online, upload documents once and track status without repeated branch visits." },
  { icon: Lock, title: "Your data stays protected", desc: "Documents are shared only with the lenders you are applying to, over secure channels." },
  { icon: Scale, title: "Transparent, no advance fees", desc: "We never ask customers for upfront fees. Rates and charges are shown as the lender offers them." },
  { icon: Layers, title: "Retail to MSME, one place", desc: "From personal and home loans to MSME, government schemes and trade finance." },
];

const audiences = [
  {
    icon: Users,
    title: "For Customers",
    desc: "Apply once, compare offers from multiple lenders and choose the best EMI and rate for your needs.",
    cta: { label: "Check eligibility", to: "/check-eligibility" },
  },
  {
    icon: Landmark,
    title: "For Lenders",
    desc: "Pre-screened applications with complete documents, so your teams can underwrite faster.",
    cta: { label: "Contact us", to: "/contact" },
  },
  {
    icon: Handshake,
    title: "For Partners",
    desc: "DSAs, advisors and individuals can refer customers, track every case and earn on disbursals.",
    cta: { label: "Learn & Earn", to: "/learn&earn" },
  },
];

const lenderLogos = [
  { src: sbi, alt: "State Bank of India" },
  { src: hdfc, alt: "HDFC Bank" },
  { src: icici, alt: "ICICI Bank" },
  { src: axis, alt: "Axis Bank" },
  { src: kotak, alt: "Kotak Mahindra Bank" },
  { src: bob, alt: "Bank of Baroda" },
  { src: pnb, alt: "Punjab National Bank" },
  { src: yes, alt: "Yes Bank" },
  { src: bajaj, alt: "Bajaj Finance" },
  { src: tcl, alt: "Tata Capital" },
];

const faqs = [
  { q: "Is RupeeDial a bank or NBFC?", a: "No. RupeeDial is a loan comparison and assistance platform. We do not lend money. Loans are given by our partner banks and NBFCs." },
  { q: "Do I pay RupeeDial any fee?", a: "No. We never charge customers an advance or hidden fee. Any processing fee is charged by the lender and shown in their offer." },
  { q: "How does RupeeDial earn?", a: "Partner banks and NBFCs may pay RupeeDial a service fee when a customer successfully takes a product through us." },
  { q: "Who decides approval and interest rate?", a: "The lender. Approval, rate, fees and disbursal timelines are decided by the bank or NBFC as per its own policies." },
  { q: "Is my data safe with RupeeDial?", a: "Yes. Your details are used only to process your application and are shared only with the lenders you choose to apply with." },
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

const AboutPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    document.title = "About RupeeDial | India’s Digital Loan & Credit Marketplace";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      "content",
      "Learn about RupeeDial – India’s digital lending marketplace helping customers compare loans, credit cards and financial products from banks & NBFCs."
    );
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", "https://rupeedial.com/about");
  }, []);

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
                  <Sparkles className="h-3 w-3" /> About
                </span>
                India&apos;s Digital Lending Marketplace
              </span>

              <h1 className="mt-6 text-[2rem] font-extrabold leading-[1.1] tracking-tight text-[#390A5D] [overflow-wrap:anywhere] sm:text-5xl lg:text-[3.1rem]">
                Making credit{" "}
                <span className="relative inline-block bg-gradient-to-r from-[#10662A] via-[#1d8a43] to-[#10662A] bg-clip-text text-transparent">
                  simple &amp; honest
                  <svg className="absolute -bottom-2 left-0 h-3 w-full text-[#10662A]/30" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden>
                    <path d="M2 9 C 80 2, 220 2, 298 8" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                </span>{" "}
                for every Indian.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5c4d72] md:text-lg">
                RupeeDial helps individuals and businesses compare loan and credit offers from 50+ banks and NBFCs, and get expert help from
                application to disbursal — all through one simple digital journey.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/check-eligibility"
                  className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#14803a] via-[#10662A] to-[#0D4F20] px-7 py-4 text-[15px] font-semibold text-white shadow-[0_14px_34px_rgba(16,102,42,0.32)] transition hover:-translate-y-0.5"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative">Check Loan Eligibility</span>
                  <ArrowRight className="relative h-4 w-4 transition group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/expert"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#10662A]/30 bg-white px-7 py-4 text-[15px] font-semibold text-[#10662A] shadow-sm transition hover:-translate-y-0.5 hover:border-[#10662A] hover:bg-[#E8F7EC]"
                >
                  <Phone className="h-4 w-4" /> Talk to a Loan Expert
                </Link>
              </div>
            </div>

            <div className="rd-rise rd-rise-delay-2 relative mx-auto w-full max-w-[520px]">
              <div className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-[#10662A]/20 to-[#B0E9B2]/30 blur-2xl" aria-hidden />
              <div className="relative rounded-[1.75rem] bg-gradient-to-br from-[#10662A]/25 via-white to-[#B0E9B2]/60 p-[1.5px] shadow-[0_30px_70px_rgba(16,102,42,0.18)]">
                <div className="rounded-[1.7rem] bg-white/95 p-4">
                  <img
                    src={about}
                    alt="RupeeDial digital lending platform connecting borrowers with banks and NBFCs"
                    className="mx-auto h-60 w-auto max-w-full object-contain sm:h-80"
                  />
                </div>
              </div>
              <div className="rd-float absolute -left-3 top-8 flex items-center gap-2.5 rounded-2xl border border-[#e2efe6] bg-white/95 px-4 py-3 shadow-[0_14px_30px_rgba(16,102,42,0.15)] sm:-left-6">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E8F7EC] text-[#10662A]">
                  <BadgeCheck className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Experience</p>
                  <p className="text-lg font-extrabold leading-tight text-[#10662A]">16+ years</p>
                </div>
              </div>
              <div className="rd-float-slow absolute -right-3 bottom-8 flex items-center gap-2.5 rounded-2xl bg-gradient-to-br from-[#14803a] to-[#0D4F20] px-4 py-3 text-white shadow-[0_16px_34px_rgba(16,102,42,0.35)] sm:-right-6">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15">
                  <ShieldCheck className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="text-[10px] font-medium opacity-90">Customer fees</p>
                  <p className="text-lg font-extrabold leading-tight">₹0 advance</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-[#e2efe6] bg-white/80 shadow-[0_14px_36px_rgba(16,102,42,0.08)] backdrop-blur md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`px-4 py-5 text-center ${i % 2 === 1 ? "border-l border-[#eef5f0]" : ""} ${i >= 2 ? "border-t border-[#eef5f0] md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
              >
                <p className="bg-gradient-to-b from-[#14803a] to-[#0D4F20] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent md:text-[1.75rem]">{s.value}</p>
                <p className="mt-1 text-xs font-medium text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ STORY ═══════════════ */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div>
            <span className={eyebrow}>
              <Sparkles className="h-3 w-3" /> Our story
            </span>
            <h2 className="mt-4 text-[26px] font-bold leading-tight tracking-tight text-[#10662A] sm:text-[34px]">
              Built by people who saw how hard borrowing used to be
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#5c4d72]">
              <p>
                For years, getting a loan in India meant repeated bank visits, unclear eligibility, piles of paperwork and calls full of false
                promises. Many genuine borrowers — salaried people, small shop owners, first-time entrepreneurs — gave up or ended up with the
                wrong product.
              </p>
              <p>
                <strong className="text-[#390A5D]">RupeeDial</strong> was built to fix that. Our team brings over 16 years of experience in the
                financial services ecosystem, working closely with banks and NBFCs. We combine a simple digital platform with real loan experts,
                so customers can compare suitable options and get guided support until the loan is decided.
              </p>
              <p>
                Today we help customers across India with personal, home, MSME, business and government-scheme loans, credit cards and
                insurance — with one clear rule: the customer should always understand what they are signing up for.
              </p>
            </div>
          </div>

          <div className="grid gap-5">
            {[
              {
                icon: Eye,
                label: "Our vision",
                text: "A unified, secure and transparent platform that connects borrowers with the right lenders in seconds — so taking a loan feels as simple and trustworthy as any everyday digital payment.",
              },
              {
                icon: Target,
                label: "Our mission",
                text: "Simplify access to credit by letting customers compare verified offers from multiple banks and NBFCs through a single digital journey, backed by expert help and transparent processes.",
              },
            ].map(({ icon: Icon, label, text }) => (
              <div key={label} className={`${card} overflow-hidden p-6 sm:p-7`}>
                <div className={accent} aria-hidden />
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#14803a] to-[#0D4F20] text-white shadow-[0_8px_20px_rgba(16,102,42,0.25)]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10662A]">{label}</p>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-[#390A5D]">{text}</p>
              </div>
            ))}
            <div className="flex items-start gap-3 rounded-2xl border border-[#e2efe6] bg-[#f6fbf7] p-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#10662A]" />
              <p className="text-sm leading-relaxed text-[#5c4d72]">
                <strong className="text-[#390A5D]">Important disclosure:</strong> RupeeDial is a loan assistance and comparison platform. We do
                not lend money. Approval, interest rates, fees and disbursal timelines are decided solely by our partner banks and NBFCs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ WHAT WE DO ═══════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f3faf5] via-white to-[#f3faf5] px-4 py-16 sm:py-20">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#10662A]/[0.06] blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-6xl">
          <SectionHead
            icon={Layers}
            label="What we do"
            title="One Marketplace for Every Credit Need"
            subtitle="Explore, compare and apply for loan and credit products through a single application."
          />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {products.map(({ label, path, icon: Icon }) => (
              <Link key={path} to={path} className={`${card} flex flex-col items-center p-5 text-center`}>
                <div className={accent} aria-hidden />
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#E8F7EC] text-[#10662A] transition group-hover:bg-[#10662A] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="mt-3 text-sm font-semibold text-[#390A5D]">{label}</span>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#10662A] opacity-0 transition group-hover:opacity-100">
                  Explore <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
            <Link
              to="/check-eligibility"
              className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#14803a] to-[#0D4F20] p-5 text-center text-white shadow-[0_14px_34px_rgba(16,102,42,0.25)] transition hover:-translate-y-1.5"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15">
                <ArrowRight className="h-5 w-5" />
              </span>
              <span className="mt-3 text-sm font-semibold">Not sure? Check eligibility</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ WHY DIFFERENT ═══════════════ */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHead icon={BadgeCheck} label="Why RupeeDial" title="How We Do Things Differently" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className={`${card} overflow-hidden p-6`}>
                <div className={accent} aria-hidden />
                <span className="pointer-events-none absolute right-4 top-2 text-6xl font-extrabold text-[#10662A]/[0.06]">0{i + 1}</span>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#14803a] to-[#0D4F20] text-white shadow-[0_8px_20px_rgba(16,102,42,0.25)] transition group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-[#10662A]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ WHO WE SERVE ═══════════════ */}
      <section className="px-4 pb-16 sm:pb-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#14803a] via-[#10662A] to-[#0B3F1A] px-6 py-12 text-white shadow-[0_24px_60px_rgba(16,102,42,0.28)] sm:px-10">
          <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden />
          <div className="relative">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]">
                <Users className="h-3 w-3" /> Who we serve
              </span>
              <h2 className="mt-4 text-[26px] font-bold tracking-tight sm:text-[32px]">One Platform, Three Communities</h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {audiences.map(({ icon: Icon, title, desc, cta }) => (
                <div key={title} className="flex flex-col rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/15">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mt-4 text-lg font-semibold">{title}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/80">{desc}</p>
                  <Link to={cta.to} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:underline">
                    {cta.label} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ LENDERS ═══════════════ */}
      <section className="px-4 pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <SectionHead icon={Landmark} label="Lending partners" title="Working With India's Leading Lenders" subtitle="Public sector banks, private banks and NBFCs — compare them all in one place." />
          <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#e2efe6] bg-white py-6 shadow-[0_10px_30px_rgba(16,102,42,0.07)]">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" aria-hidden />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" aria-hidden />
            <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
              {[0, 1].map((dup) =>
                lenderLogos.map((l) => (
                  <div key={`${dup}-${l.alt}`} className="grid h-16 w-36 shrink-0 place-items-center rounded-xl border border-[#eef5f0] bg-white px-4" aria-hidden={dup === 1}>
                    <img src={l.src} alt={dup === 0 ? l.alt : ""} loading="lazy" className="max-h-10 max-w-full object-contain" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ FAQ ═══════════════ */}
      <section className="px-4 pb-16 sm:pb-20">
        <div className="mx-auto max-w-3xl">
          <SectionHead icon={HelpCircle} label="FAQ" title="About RupeeDial – FAQs" />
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
          <h2 className="text-[26px] font-extrabold tracking-tight text-[#10662A] md:text-4xl">Ready to Find the Right Loan?</h2>
          <p className="mx-auto mt-3 max-w-xl text-[#5c4d72]">Compare offers from 50+ lenders and get expert help — no advance fees, 100% transparent.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/check-eligibility"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#14803a] via-[#10662A] to-[#0D4F20] px-8 py-4 font-semibold text-white shadow-[0_14px_34px_rgba(16,102,42,0.32)] transition hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Check Eligibility</span>
              <ArrowRight className="relative h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#10662A]/30 bg-white px-8 py-4 font-semibold text-[#10662A] transition hover:border-[#10662A] hover:bg-[#E8F7EC]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
