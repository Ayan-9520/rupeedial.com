import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgePercent,
  Briefcase,
  Building2,
  Clock,
  Home,
  MapPin,
  Phone,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import campare from "../../assets/images/campare.png";
import sbi from "../../assets/images/sbi.png";
import hdfc from "../../assets/images/hdfc.png";
import icici from "../../assets/images/icici.png";
import axis from "../../assets/images/axis.png";

const stats = [
  { value: "50+", label: "Banks & NBFCs" },
  { value: "₹500Cr+", label: "Loans Assisted" },
  { value: "10K+", label: "Happy Customers" },
  { value: "4.8★", label: "Partner Rating" },
];

const quickProducts = [
  { label: "MSME Loan", path: "/msme-loan", icon: Building2 },
  { label: "Business Loan", path: "/business-loan", icon: Briefcase },
  { label: "Home Loan", path: "/home-loan", icon: Home },
  { label: "Personal Loan", path: "/personal-loan", icon: Wallet },
];

const lenderLogos = [
  { src: sbi, alt: "SBI" },
  { src: hdfc, alt: "HDFC Bank" },
  { src: icici, alt: "ICICI Bank" },
  { src: axis, alt: "Axis Bank" },
];

const HomeTopSection = () => {
  return (
    <section className="relative overflow-hidden border-b border-[#e2efe6] bg-gradient-to-br from-[#F5FFF8] via-white to-[#E8F7EC]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(#10662A0d_1px,transparent_1px),linear-gradient(90deg,#10662A0d_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-[#10662A]/[0.08] blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-[#B0E9B2]/50 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        <div className="grid min-w-0 grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="rd-rise min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#10662A]/15 bg-white/90 py-1 pl-1.5 pr-4 text-xs font-semibold text-[#10662A] shadow-sm backdrop-blur">
              <span className="relative flex h-5 items-center gap-1 rounded-full bg-[#10662A] px-2 text-[10px] font-bold uppercase tracking-wide text-white">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                Live
              </span>
              India&apos;s Financial Marketplace &amp; Distribution Network
            </div>

            <h1 className="mt-6 max-w-full text-[2rem] font-extrabold leading-[1.1] tracking-tight text-[#390A5D] [overflow-wrap:anywhere] sm:text-5xl lg:text-[3.25rem]">
              Find the right loan, compare offers,{" "}
              <span className="relative inline-block bg-gradient-to-r from-[#10662A] via-[#1d8a43] to-[#10662A] bg-clip-text text-transparent">
                and get expert help.
                <svg className="absolute -bottom-2 left-0 h-3 w-full text-[#10662A]/30" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden>
                  <path d="M2 9 C 80 2, 220 2, 298 8" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5c4d72] md:text-lg">
              Compare loan options from 50+ lenders and choose the offer that fits your needs. Simple and hassle-free.{" "}
              <span className="font-semibold text-[#10662A]">No advance fees. 100% transparent.</span>
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { icon: ShieldCheck, text: "100% Secure" },
                { icon: Phone, text: "Expert Call 24h" },
                { icon: MapPin, text: "Pan-India" },
              ].map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e2efe6] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#390A5D] shadow-sm"
                >
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-[#10662A]/10">
                    <Icon className="h-2.5 w-2.5 text-[#10662A]" />
                  </span>
                  {text}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/check-eligibility"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#14803a] via-[#10662A] to-[#0D4F20] px-7 py-4 text-[15px] font-semibold text-white shadow-[0_14px_34px_rgba(16,102,42,0.32)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(16,102,42,0.4)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">I Need Finance</span>
                <ArrowRight className="relative h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/partner-login"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#10662A]/30 bg-white px-7 py-4 text-center text-[15px] font-semibold text-[#10662A] shadow-sm transition hover:-translate-y-0.5 hover:border-[#10662A] hover:bg-[#E8F7EC]"
              >
                I Want to Earn as a Partner
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold text-slate-500">Popular:</span>
              {quickProducts.map(({ label, path, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#10662A]/15 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#10662A] transition hover:border-[#10662A] hover:bg-[#10662A] hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2">
                {lenderLogos.map((l) => (
                  <span key={l.alt} className="grid h-9 w-9 place-items-center overflow-hidden rounded-full border-2 border-white bg-white shadow-sm">
                    <img src={l.src} alt={l.alt} className="h-6 w-6 object-contain" loading="eager" />
                  </span>
                ))}
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-[#10662A] text-[10px] font-bold text-white shadow-sm">
                  50+
                </span>
              </div>
              <p className="text-xs leading-snug text-[#5c4d72]">
                Offers from <span className="font-semibold text-gray-900">leading banks & NBFCs</span>
                <br />
                in one place
              </p>
            </div>
          </div>

          <div className="rd-rise rd-rise-delay-2 relative mx-auto w-full min-w-0 max-w-[560px]">
            <div className="absolute inset-6 -z-0 rounded-[2rem] bg-gradient-to-br from-[#10662A]/20 to-[#B0E9B2]/30 blur-2xl" aria-hidden />
            <div className="relative rounded-[1.75rem] bg-gradient-to-br from-[#10662A]/25 via-white to-[#B0E9B2]/60 p-[1.5px] shadow-[0_30px_70px_rgba(16,102,42,0.18)]">
              <div className="rounded-[1.7rem] bg-white/95 p-4 backdrop-blur-sm">
                <img
                  src={campare}
                  alt="Compare loans across banks in India with RupeeDial"
                  loading="eager"
                  width={420}
                  height={360}
                  className="w-full rounded-2xl"
                />
              </div>
            </div>

            <div className="rd-float absolute -left-3 top-8 flex items-center gap-2.5 rounded-2xl border border-[#e2efe6] bg-white/95 px-4 py-3 shadow-[0_14px_30px_rgba(16,102,42,0.15)] backdrop-blur sm:-left-6">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E8F7EC] text-[#10662A]">
                <Clock className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Avg. approval</p>
                <p className="text-lg font-extrabold leading-tight text-[#10662A]">48 hours</p>
              </div>
            </div>

            <div className="rd-float-slow absolute -right-3 bottom-10 flex items-center gap-2.5 rounded-2xl bg-gradient-to-br from-[#14803a] to-[#0D4F20] px-4 py-3 text-white shadow-[0_16px_34px_rgba(16,102,42,0.35)] sm:-right-6">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15">
                <BadgePercent className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="text-[10px] font-medium opacity-90">Starting rates from</p>
                <p className="text-xl font-extrabold leading-tight">8.40% p.a.</p>
              </div>
            </div>

            <div className="rd-float-slow absolute -bottom-4 left-8 hidden items-center gap-2 rounded-full border border-[#e2efe6] bg-white px-3.5 py-2 text-xs font-semibold text-[#390A5D] shadow-[0_10px_24px_rgba(16,102,42,0.12)] sm:flex">
              <ShieldCheck className="h-4 w-4 text-[#10662A]" /> Lender decides the credit check
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-[#e2efe6] bg-white/80 shadow-[0_14px_36px_rgba(16,102,42,0.08)] backdrop-blur md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-4 py-5 text-center ${i % 2 === 1 ? "border-l border-[#eef5f0]" : ""} ${i >= 2 ? "border-t border-[#eef5f0] md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
            >
              <p className="bg-gradient-to-b from-[#14803a] to-[#0D4F20] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent md:text-[1.75rem]">
                {s.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-4 max-w-3xl text-center text-xs leading-relaxed text-slate-500">
          The 8.40% p.a. figure and the 48-hour line are indicative. Interest rates are subject to lender terms and applicant eligibility. Loan amounts, fees and approval times depend on the lender and are estimates, not guaranteed approvals.
        </p>
      </div>
    </section>
  );
};

export default HomeTopSection;
