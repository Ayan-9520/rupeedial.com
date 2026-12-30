import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import {
  ACTIVATION_FEE,
  CATEGORY_LEAD_PRICES,
  CRM_APP_URL,
  PARTNER_PLANS,
  PAYOUT_MIN,
  RECHARGE_BONUS,
  RECHARGE_MIN,
  cycleLabel,
  cyclePrice,
  effectiveMonthly,
  type PlanCycle,
} from "../data/partnerPlans";

const CYCLES: { id: PlanCycle; label: string; off?: string }[] = [
  { id: "monthly", label: "Monthly" },
  { id: "quarterly", label: "Quarterly", off: "10% off" },
  { id: "yearly", label: "Yearly", off: "20% off" },
];

function isCycle(value: string | null): value is PlanCycle {
  return value === "monthly" || value === "quarterly" || value === "yearly";
}

export default function PlanDetail() {
  const { planId } = useParams();
  const [search] = useSearchParams();
  const plan = PARTNER_PLANS.find((item) => item.id === planId);
  const cycleParam = search.get("cycle");
  const initial: PlanCycle = isCycle(cycleParam) ? cycleParam : "monthly";
  const [cycle, setCycle] = useState<PlanCycle>(initial);

  useEffect(() => {
    document.title = plan ? `${plan.name} plan | RupeeDial` : "Plan | RupeeDial";
  }, [plan]);

  if (!plan) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#390A5D]">This plan is not on the list</h1>
        <Link to="/pricing" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#10662A]">
          <ArrowLeft className="h-4 w-4" /> All plans
        </Link>
      </main>
    );
  }

  const total = cyclePrice(plan.monthly, cycle);
  const perMo = effectiveMonthly(plan.monthly, cycle);

  return (
    <main className="min-h-[70vh] bg-gray-50">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <Link to="/pricing" className="inline-flex items-center gap-1 text-sm font-semibold text-[#10662A]">
          <ArrowLeft className="h-4 w-4" /> All plans
        </Link>

        <div className="mt-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          {plan.highlighted && (
            <span className="rounded-full bg-[#10662A] px-3 py-1 text-xs font-semibold text-white">Most popular</span>
          )}
          <h1 className="mt-3 text-2xl font-extrabold text-gray-900 sm:text-3xl">{plan.name}</h1>
          <p className="mt-1 text-sm text-gray-500">{plan.tagline}</p>

          <div className="mt-5 flex w-full max-w-md rounded-xl border border-gray-200 bg-gray-50 p-1">
            {CYCLES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCycle(item.id)}
                className={`flex-1 rounded-lg px-2 py-2 text-sm font-semibold ${cycle === item.id ? "bg-[#10662A] text-white" : "text-gray-600"}`}
              >
                {item.label}
                {item.off && <span className={`block text-[10px] ${cycle === item.id ? "text-green-100" : "text-[#10662A]"}`}>{item.off}</span>}
              </button>
            ))}
          </div>

          <p className="mt-5">
            <span className="text-4xl font-extrabold tabular-nums text-gray-900">₹{total.toLocaleString("en-IN")}</span>
            <span className="text-sm text-gray-500"> / {cycleLabel(cycle)}</span>
          </p>
          {cycle !== "monthly" && (
            <p className="mt-1 text-xs text-gray-500">Works out to ₹{perMo.toLocaleString("en-IN")} per month</p>
          )}

          <div className="mt-5 grid grid-cols-2 gap-3 rounded-lg bg-green-50 p-4 text-center">
            <div>
              <p className="text-xl font-bold text-[#10662A]">{plan.seats}</p>
              <p className="text-xs text-gray-600">CRM login{plan.seats > 1 ? "s" : ""}</p>
            </div>
            <div>
              <p className="text-xl font-bold text-[#10662A]">₹{plan.leadCreditsMonthly.toLocaleString("en-IN")}</p>
              <p className="text-xs text-gray-600">Lead credits / month</p>
            </div>
          </div>

          <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-[#10662A]">What is included</h2>
          <ul className="mt-3 space-y-2.5">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10662A]" strokeWidth={3} />
                {feature}
              </li>
            ))}
          </ul>

          <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-[#10662A]">Same on every plan</h2>
          <ul className="mt-3 space-y-2 text-sm text-gray-700">
            <li>Lead prices: {CATEGORY_LEAD_PRICES.map((item) => `${item.label} ₹${item.price}`).join(" · ")}</li>
            <li>Optional activation fee ₹{ACTIVATION_FEE}. Minimum wallet recharge ₹{RECHARGE_MIN}.</li>
            {RECHARGE_BONUS.map((row) => (
              <li key={row.min}>
                Recharge ₹{row.min.toLocaleString("en-IN")} or more: {row.percent}% extra lead credit. This is not cash.
              </li>
            ))}
            <li>Minimum bank payout ₹{PAYOUT_MIN}. Cancel anytime. Unused credits stay in the wallet.</li>
          </ul>

          <div className="mt-8 rounded-xl border border-[#d8ecdd] bg-[#f6fbf7] p-4">
            <p className="text-sm font-semibold text-[#390A5D]">Next step</p>
            <p className="mt-1 text-xs text-gray-600">Read the plan first. Payment starts only after you continue.</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <Link
                to="/partner-login"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#10662A] px-4 py-3 text-sm font-semibold text-white"
              >
                Apply as a new partner <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`${CRM_APP_URL}/auth?next=/dashboard/billing`}
                className="inline-flex flex-1 items-center justify-center rounded-lg border border-[#10662A] px-4 py-3 text-center text-sm font-semibold text-[#10662A]"
              >
                I already have a login
              </a>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {PARTNER_PLANS.filter((item) => item.id !== plan.id).map((item) => (
            <Link
              key={item.id}
              to={`/pricing/${item.id}?cycle=${cycle}`}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm"
            >
              <span className="font-semibold text-[#390A5D]">{item.name}</span>
              <span className="mt-0.5 block text-xs text-gray-500">₹{item.monthly.toLocaleString("en-IN")} / month · view details</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
