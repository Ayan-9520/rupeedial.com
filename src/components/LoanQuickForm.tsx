import { useState } from "react";
import { apiUrl } from "../config/api";

export type LoanQuickValues = {
  fullName: string;
  mobile: string;
  city: string;
  loanAmount: string;
  income: string;
  employmentType: string;
  existingEmi: string;
  email: string;
  purpose: string;
  extra: string;
};

const empty: LoanQuickValues = {
  fullName: "",
  mobile: "",
  city: "",
  loanAmount: "",
  income: "",
  employmentType: "",
  existingEmi: "",
  email: "",
  purpose: "",
  extra: "",
};

export function loanQuickProblems(values: LoanQuickValues, extraLabel?: string) {
  const problems: Record<string, string> = {};
  if (values.fullName.trim().length < 2) problems.fullName = "Enter your name";
  if (!/^[6-9]\d{9}$/.test(values.mobile)) problems.mobile = "Enter a 10-digit mobile starting with 6–9";
  if (!values.city.trim()) problems.city = "Enter your city";
  if (!Number(values.loanAmount)) problems.loanAmount = "Enter the loan amount";
  if (Number(values.income) < 15000) problems.income = "Income should be at least ₹15,000";
  if (!values.employmentType) problems.employmentType = "Select salaried or self-employed";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) problems.email = "Enter a valid email, or leave it blank";
  if (extraLabel && !values.extra) problems.extra = "Please choose one";
  return problems;
}

export async function submitQuickLead(endpoint: string, loanDetails: Record<string, unknown>) {
  const formData = new FormData();
  formData.append("loanDetails", JSON.stringify({
    ...loanDetails,
    monthlyIncome: loanDetails.monthlyIncome ?? loanDetails.formMonthlyIncome ?? loanDetails.income ?? 0,
  }));
  formData.append("selectedBanks", JSON.stringify([{
    id: "later",
    bankName: "To be matched",
    interestRate: 0,
    emi: 0,
  }]));
  const res = await fetch(apiUrl(endpoint), { method: "POST", body: formData });
  const raw = await res.text();
  let json: { success?: boolean; leadId?: string; message?: string } | null = null;
  try {
    json = raw ? JSON.parse(raw) : null;
  } catch {
    throw new Error("Server returned an invalid response");
  }
  if (!res.ok || !json || json.success === false || !json.leadId) {
    throw new Error(json?.message || "Could not submit. Please try again.");
  }
  return json.leadId;
}

export function LoanQuickForm({
  eyebrow,
  title,
  extraLabel,
  extraOptions,
  notice,
  done,
  busy,
  onSubmit,
}: {
  eyebrow: string;
  title: string;
  extraLabel?: string;
  extraOptions?: { value: string; label: string }[];
  notice?: string;
  done?: string;
  busy?: boolean;
  onSubmit: (values: LoanQuickValues) => void;
}) {
  const [values, setValues] = useState<LoanQuickValues>(empty);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (key: keyof LoanQuickValues, value: string) => setValues((prev) => ({ ...prev, [key]: value }));
  const field = "mt-1 h-11 w-full rounded-xl border border-[#d7ead4] bg-[#f7fbf8] px-3 text-sm text-[#390A5D] outline-none focus:border-[#10662A] focus:bg-white";

  return (
    <form
      className="h-fit w-full max-w-[440px] shrink-0 self-start rounded-[28px] border border-[#d7ead4] bg-white p-5 shadow-[0_18px_50px_rgba(16,102,42,0.08)] md:w-[440px] md:p-6"
      onSubmit={(event) => {
        event.preventDefault();
        const problems = loanQuickProblems(values, extraLabel);
        if (!agreed) problems.agree = "Please agree so we can contact you";
        setErrors(problems);
        if (Object.keys(problems).length === 0) onSubmit(values);
      }}
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#10662A]">{eyebrow}</p>
      <h2 className="mt-1 font-display text-2xl font-bold text-[#390A5D]">{title}</h2>
      <p className="mt-1 text-sm text-[#390A5D]">A few details are enough. A specialist will call for the rest.</p>
      {done ? (
        <div className="mt-5 rounded-2xl border border-[#d7ead4] bg-[#f4fbf6] px-4 py-4 text-sm text-[#390A5D]">
          <p className="font-semibold text-[#10662A]">Application received.</p>
          <p className="mt-1">Reference {done}. It is on the RupeeDial leadboard. Refresh the CRM leadboard to see the new card.</p>
        </div>
      ) : null}
      {!done && <><div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="block text-xs font-semibold text-[#390A5D]">Full name *
          <input className={field} value={values.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="Your name" />
          {errors.fullName ? <span className="mt-1 block text-[11px] text-red-700">{errors.fullName}</span> : null}
        </label>
        <label className="block text-xs font-semibold text-[#390A5D]">Mobile *
          <input className={field} inputMode="numeric" value={values.mobile} onChange={(e) => set("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit mobile" />
          {errors.mobile ? <span className="mt-1 block text-[11px] text-red-700">{errors.mobile}</span> : null}
        </label>
        <label className="block text-xs font-semibold text-[#390A5D]">City *
          <input className={field} value={values.city} onChange={(e) => set("city", e.target.value)} placeholder="Delhi, Noida, Mumbai" />
          {errors.city ? <span className="mt-1 block text-[11px] text-red-700">{errors.city}</span> : null}
        </label>
        <label className="block text-xs font-semibold text-[#390A5D]">Loan amount (₹) *
          <input className={field} inputMode="numeric" value={values.loanAmount} onChange={(e) => set("loanAmount", e.target.value.replace(/\D/g, ""))} placeholder="500000" />
          {errors.loanAmount ? <span className="mt-1 block text-[11px] text-red-700">{errors.loanAmount}</span> : null}
        </label>
        <label className="block text-xs font-semibold text-[#390A5D]">Net monthly income (₹) *
          <input className={field} inputMode="numeric" value={values.income} onChange={(e) => set("income", e.target.value.replace(/\D/g, ""))} placeholder="40000" />
          {errors.income ? <span className="mt-1 block text-[11px] text-red-700">{errors.income}</span> : null}
        </label>
        <label className="block text-xs font-semibold text-[#390A5D]">Work *
          <select className={field} value={values.employmentType} onChange={(e) => set("employmentType", e.target.value)}>
            <option value="">Salaried or self-employed</option>
            <option value="salaried">Salaried</option>
            <option value="self-employed">Self-employed</option>
          </select>
          {errors.employmentType ? <span className="mt-1 block text-[11px] text-red-700">{errors.employmentType}</span> : null}
        </label>
        {extraLabel && extraOptions ? (
          <label className="block text-xs font-semibold text-[#390A5D]">{extraLabel} *
            <select className={field} value={values.extra} onChange={(e) => set("extra", e.target.value)}>
              <option value="">Select</option>
              {extraOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
            {errors.extra ? <span className="mt-1 block text-[11px] text-red-700">{errors.extra}</span> : null}
          </label>
        ) : null}
        <label className="block text-xs font-semibold text-[#390A5D]">Existing EMI (optional)
          <input className={field} inputMode="numeric" value={values.existingEmi} onChange={(e) => set("existingEmi", e.target.value.replace(/\D/g, ""))} placeholder="0" />
        </label>
        <label className="block text-xs font-semibold text-[#390A5D]">Email (optional)
          <input className={field} value={values.email} onChange={(e) => set("email", e.target.value)} placeholder="name@email.com" />
          {errors.email ? <span className="mt-1 block text-[11px] text-red-700">{errors.email}</span> : null}
        </label>
        <label className="block text-xs font-semibold text-[#390A5D] sm:col-span-2">What is the loan for (optional)
          <input className={field} value={values.purpose} onChange={(e) => set("purpose", e.target.value)} placeholder="Home, business, medical, car" />
        </label>
      </div>
      <label className="mt-4 flex items-start gap-2 text-xs leading-5 text-[#390A5D]">
        <input type="checkbox" className="mt-1" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
        <span>RupeeDial and its partner banks may contact me about this loan. I agree to the privacy policy.</span>
      </label>
      {errors.agree ? <p className="mt-1 text-[11px] text-red-700">{errors.agree}</p> : null}
      {notice ? <p className="mt-3 text-sm text-red-700">{notice}</p> : null}
      <button type="submit" disabled={busy} className="mt-5 w-full rounded-full bg-[#10662A] py-3 text-sm font-semibold text-white hover:bg-[#0c3d22] disabled:opacity-60">{busy ? "Submitting…" : "Submit application"}</button>
      </>}
    </form>
  );
}
