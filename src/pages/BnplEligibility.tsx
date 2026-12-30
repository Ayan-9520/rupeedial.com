import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { apiUrl } from "../config/api";
import kissht from "../assets/bnpl/kissht.png";
import snapmint from "../assets/bnpl/Snapmint.png";
import lazypay from "../assets/bnpl/LazyPay.png";
import moneytap from "../assets/bnpl/MoneyTap.jfif";
import kreditbee from "../assets/bnpl/KreditBee.png";
import fibe from "../assets/bnpl/Fibe.png";

type Kind = "pay-later" | "instant" | "line";

const kinds: { id: Kind; title: string; note: string }[] = [
  { id: "pay-later", title: "Buy Now Pay Later", note: "Small checkout purchase. Often no interest if you pay on time." },
  { id: "instant", title: "Instant personal loan", note: "Lump sum to your bank. Interest on the full amount." },
  { id: "line", title: "Credit line", note: "A limit you draw from. Interest only on what you use." },
];

const platforms: { name: string; logo: string; kinds: Kind[]; note: string }[] = [
  { name: "Snapmint", logo: snapmint, kinds: ["pay-later"], note: "EMI on shopping" },
  { name: "LazyPay", logo: lazypay, kinds: ["pay-later", "instant"], note: "Pay later and small loans" },
  { name: "KreditBee", logo: kreditbee, kinds: ["instant"], note: "Small-ticket personal loans" },
  { name: "Fibe", logo: fibe, kinds: ["instant"], note: "Instant loans for salaried users" },
  { name: "Kissht", logo: kissht, kinds: ["line"], note: "Revolving credit line" },
  { name: "MoneyTap", logo: moneytap, kinds: ["line"], note: "Line of credit, interest on usage" },
];

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function emiAmount(principal: number, annualRate: number, months: number) {
  const r = annualRate / 12 / 100;
  if (months <= 0) return principal;
  if (r === 0) return principal / months;
  return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
}

const BnplEligibility: React.FC = () => {
  const [params] = useSearchParams();
  const initialKind = (["pay-later", "instant", "line"].includes(params.get("kind") || "") ? params.get("kind") : "instant") as Kind;
  const [kind, setKind] = useState<Kind>(initialKind);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [employment, setEmployment] = useState("Salaried");
  const [income, setIncome] = useState("");
  const [amount, setAmount] = useState(clamp(Number(params.get("amount")) || 50000, 2000, 500000));
  const [rate, setRate] = useState(initialKind === "pay-later" ? 0 : clamp(Number(params.get("rate")) || 24, 12, 36));
  const [months, setMonths] = useState(initialKind === "pay-later" ? clamp(Number(params.get("months")) || 3, 1, 6) : initialKind === "line" ? 1 : clamp(Number(params.get("months")) || 12, 3, 36));
  const [feePct, setFeePct] = useState(initialKind === "pay-later" ? 0 : clamp(Number(params.get("fee")) || 2, 0, 5));
  const [platform, setPlatform] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [leadId, setLeadId] = useState("");

  useEffect(() => {
    document.title = "BNPL Eligibility | Pay Later, Instant Loan & Credit Line | RupeeDial";
  }, []);

  const chooseKind = (next: Kind) => {
    setKind(next);
    if (next === "pay-later") {
      setRate(0);
      setFeePct(0);
      setMonths(3);
      return;
    }
    setRate((current) => (current < 12 ? 24 : current));
    setMonths(next === "line" ? 1 : 12);
  };

  const chosen = platforms.find((item) => item.name === platform) || platforms.find((item) => item.kinds.includes(kind)) || platforms[0];

  const incomeNum = Number(income) || 0;
  const indicative = incomeNum > 0 ? Math.min(500000, Math.round(incomeNum * (kind === "pay-later" ? 2 : kind === "line" ? 6 : 8))) : 0;

  const cost = useMemo(() => {
    const fee = (amount * feePct) / 100;
    if (kind === "line") {
      const interest = (amount * rate) / 12 / 100;
      return { monthly: interest, interest, fee, payable: amount + interest + fee, label: "Interest if the full limit is used for 1 month" };
    }
    const monthly = emiAmount(amount, rate, months);
    const interest = monthly * months - amount;
    return { monthly, interest, fee, payable: monthly * months + fee, label: kind === "pay-later" ? "If paid on time" : `EMI for ${months} months` };
  }, [amount, feePct, kind, months, rate]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (name.trim().length < 3) return setError("Enter your full name.");
    if (!/^[6-9]\d{9}$/.test(mobile)) return setError("Enter a valid 10-digit mobile number.");
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Enter a valid email.");
    if (city.trim().length < 2) return setError("Enter your city.");
    if (incomeNum < 8000) return setError("Enter monthly income of at least ₹8,000.");
    if (amount < 2000 || amount > 500000) return setError("Amount must be between ₹2,000 and ₹5,00,000.");
    if (!chosen) return setError("Choose a platform.");
    if (!consent) return setError("Please allow RupeeDial to contact you about this request.");

    const product = kind === "pay-later" ? "BNPL Pay Later" : kind === "line" ? "BNPL Credit Line" : "BNPL Instant Loan";
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("formData", JSON.stringify({
        product,
        fullName: name.trim(),
        mobile,
        email: email.trim(),
        city: city.trim(),
        employment,
        monthlyIncome: incomeNum,
        existingEmi: 0,
        cibil: 0,
        propertyValue: 0,
        courseFee: 0,
        requestedAmount: amount,
        eligibleAmount: indicative || amount,
        interestRate: rate,
        tenureMonths: months,
        emi: Math.round(cost.monthly),
        acceptConsent: true,
      }));
      fd.append("selectedBank", chosen.name);
      const res = await fetch(apiUrl("eligibility/apply"), { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) throw new Error(data?.message || "Could not submit");
      setLeadId(data.leadId || "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit");
    } finally {
      setLoading(false);
    }
  };

  const field = "mt-1.5 w-full rounded-2xl border border-[#e4eee6] bg-[#fbfefc] px-3.5 py-2.5 text-sm outline-none focus:border-[#10662A]";

  const slider = (label: string, value: string, min: number, max: number, step: number, current: number, onChange: (n: number) => void) => (
    <label className="block">
      <span className="flex items-center justify-between text-sm font-semibold text-[#390A5D]">
        {label}
        <span className="rounded-lg bg-[#E8F7EC] px-2.5 py-1 text-sm font-bold text-[#10662A]">{value}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={current} onChange={(e) => onChange(Number(e.target.value))} className="mt-3 h-1.5 w-full cursor-pointer accent-[#10662A]" />
    </label>
  );

  return (
    <main className="bg-[#f4faf6] text-[#14281c]">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#10662A]">Six partners · one check</p>
        <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-[#390A5D] md:text-4xl">Pick a provider, then see the small-loan cost</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5c4d72]">₹2,000 to ₹5 lakh. Interest only when the product charges it, inside 12–36%. This is not a bank personal loan.</p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {platforms.map((item) => {
            const active = chosen?.name === item.name;
            const fit = item.kinds.includes(kind);
            return (
              <button key={item.name} type="button" onClick={() => setPlatform(item.name)} className={`overflow-hidden rounded-3xl border bg-white text-left shadow-sm ${active ? "border-[#10662A] ring-2 ring-[#10662A]/15" : "border-[#e2efe6]"}`}>
                <span className="grid h-[4.5rem] place-items-center bg-white px-3">
                  <img src={item.logo} alt="" className="max-h-10 max-w-[6.5rem] object-contain" />
                </span>
                <span className="block border-t border-[#eef5f0] px-3 py-3">
                  <span className="block text-sm font-bold text-[#390A5D]">{item.name}</span>
                  <span className="mt-0.5 block min-h-8 text-[11px] leading-4 text-[#5c6570]">{item.note}</span>
                  <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${fit ? "bg-[#E8F7EC] text-[#10662A]" : "bg-[#f4f1ea] text-[#6b7280]"}`}>{fit ? "Fits" : "Other"}</span>
                </span>
              </button>
            );
          })}
        </div>
        {leadId ? (
          <div className="rounded-[28px] bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-[#0e4d28]">Request sent</h2>
            <p className="mt-2 text-sm">Reference ID: <strong>{leadId}</strong></p>
            <p className="mt-2 text-sm text-[#5c6570]">{chosen?.name} · {kinds.find((item) => item.id === kind)?.title} · {inr(amount)}. An expert will compare this on RupeeDial. This is not a sanction.</p>
            <Link to="/bnpl-partners" className="mt-5 inline-block text-sm font-semibold text-[#0e4d28]">Back to BNPL partners</Link>
          </div>
        ) : (
          <form onSubmit={(event) => void submit(event)} className="mt-6 overflow-hidden rounded-[32px] border border-[#e2efe6] bg-white shadow-[0_20px_50px_rgba(16,102,42,0.08)] lg:grid lg:grid-cols-[1.35fr_0.75fr]">
            <div className="p-5 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#10662A]">What do you need?</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {kinds.map((item) => (
                <button key={item.id} type="button" onClick={() => chooseKind(item.id)} className={`rounded-2xl border px-3 py-3 text-left ${kind === item.id ? "border-[#10662A] bg-[#f3faf5]" : "border-[#e7e1d6]"}`}>
                  <span className="block text-sm font-semibold text-[#390A5D]">{item.title}</span>
                  <span className="mt-0.5 block text-[11px] leading-4 text-[#5c6570]">{item.note}</span>
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-medium">Full name *
                <input value={name} onChange={(e) => setName(e.target.value)} className={field} />
              </label>
              <label className="text-xs font-medium">Mobile *
                <input value={mobile} inputMode="numeric" onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} className={field} placeholder="10-digit mobile" />
              </label>
              <label className="text-xs font-medium">Email
                <input value={email} onChange={(e) => setEmail(e.target.value)} className={field} placeholder="Optional" />
              </label>
              <label className="text-xs font-medium">City *
                <input value={city} onChange={(e) => setCity(e.target.value)} className={field} />
              </label>
              <label className="text-xs font-medium">Work type
                <select value={employment} onChange={(e) => setEmployment(e.target.value)} className={field}>
                  <option>Salaried</option>
                  <option>Self-employed</option>
                  <option>Student</option>
                </select>
              </label>
              <label className="text-xs font-medium">Monthly income *
                <input value={income} inputMode="numeric" onChange={(e) => setIncome(e.target.value.replace(/\D/g, ""))} className={field} placeholder="e.g. 25000" />
              </label>
            </div>

            <div className="mt-5 space-y-5">
              {slider("Amount", inr(amount), 2000, 500000, 1000, amount, setAmount)}
              {kind !== "pay-later" && slider("Indicative rate", `${rate}% a year`, 12, 36, 0.5, rate, setRate)}
              {kind === "instant" && slider("Tenure", `${months} months`, 3, 36, 1, months, setMonths)}
              {kind === "pay-later" && slider("Pay-back window", `${months} months`, 1, 6, 1, months, setMonths)}
              {kind === "instant" && slider("Processing fee", `${feePct}%`, 0, 5, 0.5, feePct, setFeePct)}
            </div>
            </div>
            <div className="flex flex-col justify-between bg-[#0e4d28] p-5 text-white sm:p-7">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c9ecd4]">{chosen?.name} · {cost.label}</p>
                <p className="mt-2 text-4xl font-bold">{inr(cost.monthly)}</p>
                <dl className="mt-5 space-y-2 text-sm">
                  <div className="flex justify-between"><dt className="text-white/70">Amount</dt><dd>{inr(amount)}</dd></div>
                  <div className="flex justify-between"><dt className="text-white/70">Interest</dt><dd>{kind === "pay-later" ? "₹0 if paid on time" : inr(cost.interest)}</dd></div>
                  <div className="flex justify-between"><dt className="text-white/70">Fee</dt><dd>{inr(cost.fee)}</dd></div>
                  <div className="flex justify-between border-t border-white/20 pt-2 font-semibold"><dt>Total shown</dt><dd>{inr(cost.payable)}</dd></div>
                </dl>
                {indicative > 0 && <p className="mt-4 text-xs leading-5 text-white/80">Indicative limit from this income is about {inr(indicative)}.</p>}
              </div>
              <div className="mt-6">
                <label className="flex items-start gap-2 text-xs leading-5 text-white/80">
                  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
                  RupeeDial may contact me about {chosen?.name}. The lender’s Key Fact Statement is the final cost.
                </label>
                {error ? <p className="mt-2 text-xs font-medium text-red-200">{error}</p> : null}
                <button type="submit" disabled={loading} className="mt-4 w-full rounded-full bg-white py-3 text-sm font-semibold text-[#0e4d28] disabled:opacity-60">
                  {loading ? "Sending…" : `Send to ${chosen?.name}`}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </main>
  );
};

export default BnplEligibility;
