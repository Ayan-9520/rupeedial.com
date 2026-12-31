import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Network,
  ShieldCheck,
  UserCheck,
  Users,
  Zap,
} from "lucide-react";

const trustPoints = [
  {
    icon: Network,
    title: "Multiple Lenders",
    desc: "Compare loan offers from multiple trusted banks on one platform.",
  },
  {
    icon: Zap,
    title: "Quick Approvals",
    desc: "Fast-track processing to get approvals in minutes, not days.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Digital Process",
    desc: "100% safe and encrypted online application journey.",
  },
  {
    icon: UserCheck,
    title: "Expert Financial Advisors",
    desc: "Dedicated loan experts to guide you at every step.",
  },
  {
    icon: Users,
    title: "Strong DSA Network",
    desc: "Partners help collect the papers a lender asks for. Approval stays with the lender.",
  },
  {
    icon: BadgeCheck,
    title: "Transparent Process",
    desc: "Fees, rate and approval are on the lender’s letter.",
  },
];

export default function WhyTrustRupeeDial() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#f3faf5] via-white to-[#f3faf5] py-16 md:py-20">
      <div className="pointer-events-none absolute -right-32 top-16 h-80 w-80 rounded-full bg-[#10662A]/[0.06] blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-[#390A5D]/[0.04] blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10662A]/15 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10662A] shadow-sm">
            <ShieldCheck className="h-3 w-3" /> Why RupeeDial
          </span>
          <h2 className="mt-4 text-[28px] font-bold tracking-tight text-[#10662A] sm:text-[34px]">
            Why Thousands Trust RupeeDial
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5c4d72] sm:text-[15px]">
            We simplify loan comparison with speed, security, and expert guidance — helping you make smarter financial
            decisions.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trustPoints.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-[#e2efe6] bg-white p-7 shadow-[0_10px_30px_rgba(16,102,42,0.06)] transition duration-300 hover:-translate-y-1.5 hover:border-[#10662A]/30 hover:shadow-[0_18px_40px_rgba(16,102,42,0.14)]"
              >
                <div
                  className="absolute inset-x-7 top-0 h-[3px] rounded-b-full bg-gradient-to-r from-[#10662A] via-[#2a9d4f] to-[#10662A] opacity-0 transition group-hover:opacity-100"
                  aria-hidden
                />
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br from-[#E8F7EC] to-transparent transition duration-500 group-hover:scale-125"
                  aria-hidden
                />
                <span
                  className="pointer-events-none absolute right-6 top-5 select-none text-4xl font-extrabold tracking-tight text-[#10662A]/[0.07] transition group-hover:text-[#10662A]/[0.12]"
                  aria-hidden
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#E8F7EC] to-[#d3efdb] text-[#10662A] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition duration-300 group-hover:from-[#14803a] group-hover:to-[#10662A] group-hover:text-white group-hover:shadow-[0_10px_22px_rgba(16,102,42,0.3)]">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="relative mt-5 text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-[#5c4d72]">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#10662A] to-[#0d4f20] px-6 py-6 text-center shadow-[0_18px_40px_rgba(16,102,42,0.25)] sm:flex-row sm:px-8 sm:text-left">
          <div>
            <p className="text-lg font-bold text-white">Ready to find your best loan offer?</p>
            <p className="mt-0.5 text-sm text-white/80">Compare banks and NBFCs. A lender decides whether its credit check affects your score.</p>
          </div>
          <Link
            to="/check-eligibility"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#10662A] shadow-md transition hover:bg-[#E8F7EC]"
          >
            Check eligibility <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
