import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Copy,
  Loader2,
  Lock,
  PhoneCall,
  XCircle,
} from "lucide-react";
import { CRM_API_URL } from "../../data/partnerPlans";

type Opt = { value: string; label: string };
const o = (pairs: [string, string][]): Opt[] => pairs.map(([value, label]) => ({ value, label }));

export const FACILITIES = o([
  ["cash_credit", "Cash Credit"],
  ["overdraft", "Overdraft"],
  ["dropline_od", "Drop-line OD"],
  ["term_loan", "Term Loan"],
  ["machinery_loan", "Machinery Loan"],
  ["equipment_finance", "Equipment Finance"],
  ["commercial_vehicle", "Commercial Vehicle Loan"],
  ["project_finance", "Project Finance"],
  ["invoice_discounting", "Invoice Discounting"],
  ["bill_discounting", "Bill Discounting"],
  ["purchase_finance", "Purchase / Vendor Finance"],
  ["bank_guarantee", "Bank Guarantee"],
  ["letter_of_credit", "Letter of Credit"],
  ["secured_business_loan", "Secured Business Loan (against property)"],
  ["unsecured_business_loan", "Unsecured Business Loan"],
]);

const CONSTITUTIONS = o([
  ["proprietorship", "Proprietorship"],
  ["partnership", "Partnership"],
  ["llp", "LLP"],
  ["private_limited", "Private Limited"],
  ["public_limited", "Public Limited"],
]);
const VINTAGE = o([
  ["0.5", "Less than 1 year"], ["1", "1 year"], ["2", "2 years"], ["3", "3 years"], ["4", "4 years"],
  ["5", "5 years"], ["8", "6–10 years"], ["12", "10+ years"],
]);
const SECTORS = o([
  ["manufacturing", "Manufacturing"], ["trading", "Trading"], ["services", "Services"],
  ["construction", "Construction & Real Estate"], ["agriculture", "Agriculture & allied"],
]);
const STAGES = o([["established", "Established"], ["growth", "Growing"], ["new", "New"], ["greenfield", "Greenfield (not started)"], ["turnaround", "Turnaround"]]);
const PROMOTER = o([
  ["general", "General"], ["women", "Women"], ["sc", "SC"], ["st", "ST"], ["obc", "OBC"],
  ["minority", "Minority"], ["ex_serviceman", "Ex-Serviceman"], ["differently_abled", "Differently-abled"],
]);
const YES_NO_PARTIAL = o([["yes", "Yes"], ["no", "No"], ["partial", "Partial"], ["tbd", "Not sure"]]);
const UDYAM = o([["yes", "Yes"], ["no", "No"], ["pending", "Applied / pending"]]);
const GST = o([["regular", "Filed regularly"], ["delays", "Some delays"], ["not_filed", "Not filed / not registered"]]);
const STATES = [
  "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jammu & Kashmir", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Odisha", "Punjab",
  "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Other",
];
const BANKS = [
  "SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "Bank of Baroda", "PNB", "Canara Bank",
  "Union Bank of India", "Indian Bank", "Bank of India", "Kotak Mahindra Bank", "SIDBI",
];

type Assessment = {
  summary: { facility_label: string; requested_amount: number; eligible_amount: number; verdict: string; headline: string };
  risk: { score: number; grade: string; chance: string; flags: { type: "good" | "warn" | "bad"; text: string }[] };
  ratios: { dscr: number | null; enterprise_size: string; profit_is_estimate: boolean };
  options: { facility: string; label: string; amount: number; rate_min: number; rate_max: number; rate_unit: string; emi: number; note: string; recommended: boolean }[];
  schemes: { key: string; name: string; eligible: boolean; detail: string }[];
  lenders: { name: string; kind: string; amount: number; rate_min: number; rate_max: number; chance: string; preferred: boolean; cgtmse: boolean }[];
  documents: { key: string; label: string }[];
  assumptions: string[];
};

type Form = {
  contact_name: string;
  mobile: string;
  email: string;
  company_name: string;
  constitution: string;
  pan: string;
  gstin: string;
  city: string;
  state: string;
  vintage_years: string;
  annual_turnover: string;
  sector: string;
  industry: string;
  company_stage: string;
  promoter_category: string;
  udyam_registered: string;
  gst_regularity: string;
  facility: string;
  required_amount: string;
  collateral: string;
  existing_emi: string;
  top_customer_share: string;
  preferred_banks: string[];
  consent: boolean;
  website: string;
};

const digits = (v: string) => v.replace(/\D/g, "");
const num = (v: string) => Number(digits(v)) || 0;
const groupINR = (v: string) => (digits(v) ? Number(digits(v)).toLocaleString("en-IN") : "");
const shortINR = (n: number) =>
  n >= 1e7 ? `₹${(n / 1e7).toFixed(2).replace(/\.00$/, "")} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(1).replace(/\.0$/, "")} L` : `₹${Math.round(n).toLocaleString("en-IN")}`;

const fieldBase =
  "w-full h-12 rounded-xl border bg-white px-4 text-[15px] text-gray-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4 focus:ring-[#10662A]/10 focus:border-[#10662A]/50";

const Field: React.FC<{ label: string; error?: string; hint?: string; children: React.ReactNode; wide?: boolean }> = ({ label, error, hint, children, wide }) => (
  <label className={`block ${wide ? "sm:col-span-2" : ""}`}>
    <span className="mb-1.5 block text-[13px] font-semibold text-gray-900">{label}</span>
    {children}
    {error ? <span className="mt-1 block text-xs font-medium text-red-600">{error}</span> : hint ? <span className="mt-1 block text-xs text-slate-500">{hint}</span> : null}
  </label>
);

const Select: React.FC<{ value: string; onChange: (v: string) => void; options: Opt[]; placeholder?: string; invalid?: boolean }> = ({ value, onChange, options, placeholder = "Select", invalid }) => (
  <div className="relative">
    <select
      className={`${fieldBase} appearance-none pr-10 ${invalid ? "border-red-400" : "border-slate-200"}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">{placeholder}</option>
      {options.map((x) => (
        <option key={x.value} value={x.value}>{x.label}</option>
      ))}
    </select>
    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
  </div>
);

const Money: React.FC<{ value: string; onChange: (v: string) => void; placeholder: string; invalid?: boolean }> = ({ value, onChange, placeholder, invalid }) => (
  <div className="relative">
    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
    <input
      inputMode="numeric"
      className={`${fieldBase} pl-8 ${invalid ? "border-red-400" : "border-slate-200"}`}
      placeholder={placeholder}
      value={groupINR(value)}
      onChange={(e) => onChange(digits(e.target.value).slice(0, 12))}
    />
  </div>
);

const PARTS = ["Contact & company", "Business profile", "Loan requirement"];
const chanceColor: Record<string, string> = { High: "text-green-700", Good: "text-sky-700", Fair: "text-amber-700", Low: "text-red-600" };
const gradeColor: Record<string, string> = { A: "text-green-700", B: "text-sky-700", C: "text-amber-600", D: "text-red-600" };

const BusinessEligibility: React.FC<{ initialFacility?: string }> = ({ initialFacility = "" }) => {
  const [part, setPart] = useState(1);
  const [form, setForm] = useState<Form>({
    contact_name: "", mobile: "", email: "", company_name: "", constitution: "", pan: "", gstin: "", city: "", state: "",
    vintage_years: "", annual_turnover: "", sector: "", industry: "", company_stage: "", promoter_category: "",
    udyam_registered: "", gst_regularity: "", facility: initialFacility, required_amount: "", collateral: "",
    existing_emi: "", top_customer_share: "", preferred_banks: [], consent: false, website: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [estimate, setEstimate] = useState<Assessment | null>(null);
  const [result, setResult] = useState<{ caseId: string; assessment: Assessment } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const payload = useMemo(
    () => ({
      contact_name: form.contact_name.trim() || undefined,
      mobile: form.mobile,
      email: form.email.trim() || undefined,
      company_name: form.company_name.trim(),
      constitution: form.constitution || undefined,
      pan: form.pan.trim() || undefined,
      gstin: form.gstin.trim() || undefined,
      city: form.city.trim() || undefined,
      state: form.state || undefined,
      vintage_years: Number(form.vintage_years) || 0,
      annual_turnover: num(form.annual_turnover),
      sector: form.sector || undefined,
      industry: form.industry.trim() || undefined,
      company_stage: form.company_stage || undefined,
      promoter_category: form.promoter_category || undefined,
      udyam_registered: form.udyam_registered || undefined,
      gst_regularity: form.gst_regularity || undefined,
      facility: form.facility || "term_loan",
      required_amount: num(form.required_amount),
      collateral: form.collateral || undefined,
      existing_emi: num(form.existing_emi) || undefined,
      top_customer_share: Number(form.top_customer_share) || undefined,
      preferred_banks: form.preferred_banks,
    }),
    [form],
  );

  useEffect(() => {
    if (!payload.annual_turnover || !payload.required_amount || result) return;
    const ctrl = new AbortController();
    const t = setTimeout(() => {
      fetch(`${CRM_API_URL}/api/public/business/assess`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => d && setEstimate(d))
        .catch(() => undefined);
    }, 500);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [payload, result]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [part, result]);

  const validate = (p: number) => {
    const e: Partial<Record<keyof Form, string>> = {};
    if (p === 1) {
      if (!/^[6-9]\d{9}$/.test(form.mobile)) e.mobile = "Enter a valid 10-digit mobile number";
      if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
      if (form.company_name.trim().length < 2) e.company_name = "Enter business name";
      if (form.pan && !/^[A-Z]{5}\d{4}[A-Z]$/i.test(form.pan.trim())) e.pan = "PAN format: ABCDE1234F";
    }
    if (p === 2) {
      if (!form.vintage_years) e.vintage_years = "Select business vintage";
      if (!num(form.annual_turnover)) e.annual_turnover = "Enter annual turnover";
      if (!form.sector) e.sector = "Select sector";
    }
    if (p === 3) {
      if (!form.facility) e.facility = "Select the facility you need";
      if (!num(form.required_amount)) e.required_amount = "Enter loan amount";
      if (!form.consent) e.consent = "Please accept to continue";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = async () => {
    if (!validate(part)) return;
    if (part < 3) {
      setPart(part + 1);
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    try {
      const utm = new URLSearchParams(window.location.search).get("utm_source") || undefined;
      const res = await fetch(`${CRM_API_URL}/api/public/business/cases`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, consent: form.consent, website: form.website, utm_source: utm }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.case_id) {
        const detail = Array.isArray(data?.detail) ? data.detail[0]?.msg : data?.detail;
        throw new Error(detail || "Could not submit. Please try again.");
      }
      setResult({ caseId: data.case_id, assessment: data.assessment });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Could not submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    const a = result.assessment;
    return (
      <section className="mx-auto mt-6 max-w-6xl space-y-5 px-4 sm:px-6">
        <div className="rounded-xl border border-green-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{a.summary.facility_label}</p>
              <p className="mt-1 text-lg font-bold text-gray-900 sm:text-xl">{a.summary.headline}</p>
              <p className="mt-1 text-sm text-gray-600">
                A RupeeDial business loan expert will call you. The call time is not fixed. Keep your Case ID handy.
              </p>
            </div>
            <div className="shrink-0 rounded-xl bg-[#f4faf6] px-4 py-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-slate-500">Case ID</p>
              <p className="font-mono text-base font-bold text-[#10662A]">{result.caseId}</p>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard?.writeText(result.caseId);
                  setCopied(true);
                }}
                className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#10662A]"
              >
                <Copy className="h-3 w-3" /> {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-4">
            <Stat label="Indicative limit" value={shortINR(a.summary.eligible_amount)} accent />
            <Stat label="You asked for" value={shortINR(a.summary.requested_amount)} />
            <Stat label="Profile grade" value={`${a.risk.grade} · ${a.risk.chance} chance`} className={gradeColor[a.risk.grade]} />
            <Stat label="Matching lenders" value={String(a.lenders.length)} />
          </div>
        </div>

        {a.risk.flags.length > 0 && (
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="font-semibold text-gray-900">What lenders will look at</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {a.risk.flags.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  {f.type === "good" ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" /> : f.type === "warn" ? <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" /> : <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />}
                  {f.text}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <p className="border-b border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-900">Loan options for your business</p>
          {a.options.map((x) => (
            <div key={x.facility} className={`grid grid-cols-2 gap-2 border-b border-gray-100 px-4 py-3 text-sm last:border-b-0 sm:grid-cols-[2fr_1fr_1fr_2fr] ${x.recommended ? "bg-green-50/60" : ""}`}>
              <p className="font-semibold text-gray-900">
                {x.label}
                {x.recommended && <span className="ml-2 text-[11px] font-semibold text-[#10662A]">You asked</span>}
              </p>
              <p className="font-bold text-[#10662A]">{x.amount ? shortINR(x.amount) : "—"}</p>
              <p className="text-gray-700">{x.rate_min}–{x.rate_max}%{x.rate_unit === "% p.a." ? "" : " comm."}</p>
              <p className="col-span-2 text-xs text-gray-500 sm:col-span-1">{x.note}</p>
            </div>
          ))}
        </div>

        {a.lenders.length > 0 && (
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <p className="border-b border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-900">Lenders that match your profile</p>
            {a.lenders.slice(0, 8).map((l) => (
              <div key={l.name} className="grid grid-cols-[1fr_auto] items-center gap-2 border-b border-gray-100 px-4 py-3 text-sm last:border-b-0 sm:grid-cols-[2fr_1fr_1fr_1fr]">
                <p>
                  <span className="font-semibold text-gray-900">{l.name}</span>
                  <span className="ml-2 text-xs text-gray-500">{l.kind}</span>
                  {l.preferred && <span className="ml-2 text-[11px] font-semibold text-[#10662A]">Your choice</span>}
                </p>
                <p className="font-bold text-[#10662A]">{shortINR(l.amount)}</p>
                <p className="text-gray-700">{l.rate_min}–{l.rate_max}%</p>
                <p className={`text-xs font-semibold ${chanceColor[l.chance] ?? ""}`}>{l.chance} chance</p>
              </div>
            ))}
          </div>
        )}

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="font-semibold text-gray-900">Government schemes</p>
            <ul className="mt-3 space-y-2.5">
              {a.schemes.map((s) => (
                <li key={s.key} className="text-sm">
                  <p className={`font-semibold ${s.eligible ? "text-green-700" : "text-gray-500"}`}>
                    {s.eligible ? "✓" : "✕"} {s.name}
                  </p>
                  <p className="text-xs text-gray-500">{s.detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="font-semibold text-gray-900">Keep these documents ready</p>
            <ul className="mt-3 space-y-1.5">
              {a.documents.map((d) => (
                <li key={d.key} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10662A]" /> {d.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-500">{a.assumptions.join(" ")}</p>
          <Link to="/expert" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#10662A] px-5 py-3 text-sm font-semibold text-white">
            <PhoneCall className="h-4 w-4" /> Talk to an expert now
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto mt-6 grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_340px]">
      <div className="rounded-xl border border-[#e2efe6] bg-white p-5 shadow-sm sm:p-8">
        <div className="flex gap-2">
          {PARTS.map((label, i) => (
            <div key={label} className="flex-1">
              <div className={`h-1.5 rounded-full ${i + 1 <= part ? "bg-[#10662A]" : "bg-[#10662A]/15"}`} />
              <p className={`mt-1.5 text-[11px] font-semibold ${i + 1 === part ? "text-[#10662A]" : "text-slate-400"}`}>{label}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-5 text-lg font-bold text-gray-900">{PARTS[part - 1]}</h2>

        <input
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="hidden"
          value={form.website}
          onChange={(e) => set("website", e.target.value)}
        />

        {part === 1 && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Business / company name*" error={errors.company_name}>
              <input className={`${fieldBase} ${errors.company_name ? "border-red-400" : "border-slate-200"}`} placeholder="ABC Manufacturing Pvt Ltd" value={form.company_name} onChange={(e) => set("company_name", e.target.value)} />
            </Field>
            <Field label="Your name">
              <input className={`${fieldBase} border-slate-200`} placeholder="Owner / director" value={form.contact_name} onChange={(e) => set("contact_name", e.target.value)} />
            </Field>
            <Field label="Mobile number*" error={errors.mobile}>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400">+91</span>
                <input inputMode="numeric" className={`${fieldBase} pl-12 ${errors.mobile ? "border-red-400" : "border-slate-200"}`} placeholder="10-digit mobile" value={form.mobile} onChange={(e) => set("mobile", digits(e.target.value).slice(0, 10))} />
              </div>
            </Field>
            <Field label="Email" error={errors.email}>
              <input type="email" className={`${fieldBase} ${errors.email ? "border-red-400" : "border-slate-200"}`} placeholder="you@company.com" value={form.email} onChange={(e) => set("email", e.target.value)} />
            </Field>
            <Field label="Constitution">
              <Select value={form.constitution} onChange={(v) => set("constitution", v)} options={CONSTITUTIONS} />
            </Field>
            <Field label="Business PAN" error={errors.pan} hint="Optional">
              <input className={`${fieldBase} uppercase ${errors.pan ? "border-red-400" : "border-slate-200"}`} placeholder="ABCDE1234F" value={form.pan} onChange={(e) => set("pan", e.target.value.toUpperCase().slice(0, 10))} />
            </Field>
            <Field label="GSTIN" hint="Optional">
              <input className={`${fieldBase} uppercase border-slate-200`} placeholder="22AAAAA0000A1Z5" value={form.gstin} onChange={(e) => set("gstin", e.target.value.toUpperCase().slice(0, 15))} />
            </Field>
            <Field label="State">
              <Select value={form.state} onChange={(v) => set("state", v)} options={STATES.map((s) => ({ value: s, label: s }))} placeholder="Select state" />
            </Field>
            <Field label="City">
              <input className={`${fieldBase} border-slate-200`} placeholder="e.g. Surat" value={form.city} onChange={(e) => set("city", e.target.value)} />
            </Field>
          </div>
        )}

        {part === 2 && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Business vintage*" error={errors.vintage_years}>
              <Select value={form.vintage_years} onChange={(v) => set("vintage_years", v)} options={VINTAGE} invalid={!!errors.vintage_years} />
            </Field>
            <Field label="Annual turnover*" error={errors.annual_turnover} hint="Last financial year, as per ITR / GST">
              <Money value={form.annual_turnover} onChange={(v) => set("annual_turnover", v)} placeholder="e.g. 1,50,00,000" invalid={!!errors.annual_turnover} />
            </Field>
            <Field label="Sector*" error={errors.sector}>
              <Select value={form.sector} onChange={(v) => set("sector", v)} options={SECTORS} invalid={!!errors.sector} />
            </Field>
            <Field label="Industry / what you make or sell">
              <input className={`${fieldBase} border-slate-200`} placeholder="e.g. Textile dyeing" value={form.industry} onChange={(e) => set("industry", e.target.value)} />
            </Field>
            <Field label="GST return filing">
              <Select value={form.gst_regularity} onChange={(v) => set("gst_regularity", v)} options={GST} />
            </Field>
            <Field label="Udyam registered">
              <Select value={form.udyam_registered} onChange={(v) => set("udyam_registered", v)} options={UDYAM} />
            </Field>
            <Field label="Company stage">
              <Select value={form.company_stage} onChange={(v) => set("company_stage", v)} options={STAGES} />
            </Field>
            <Field label="Promoter category" hint="Used for scheme eligibility (Stand-Up India etc.)">
              <Select value={form.promoter_category} onChange={(v) => set("promoter_category", v)} options={PROMOTER} placeholder="Skip" />
            </Field>
          </div>
        )}

        {part === 3 && (
          <>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Facility you need*" error={errors.facility}>
                <Select value={form.facility} onChange={(v) => set("facility", v)} options={FACILITIES} invalid={!!errors.facility} />
              </Field>
              <Field label="Loan amount*" error={errors.required_amount}>
                <Money value={form.required_amount} onChange={(v) => set("required_amount", v)} placeholder="e.g. 50,00,000" invalid={!!errors.required_amount} />
              </Field>
              <Field label="Collateral available">
                <Select value={form.collateral} onChange={(v) => set("collateral", v)} options={YES_NO_PARTIAL} />
              </Field>
              <Field label="Existing loan EMIs per month" hint="Leave empty if none">
                <Money value={form.existing_emi} onChange={(v) => set("existing_emi", v)} placeholder="0" />
              </Field>
              <Field label="Largest customer's share of sales (%)" hint="Optional">
                <input inputMode="numeric" className={`${fieldBase} border-slate-200`} placeholder="e.g. 25" value={form.top_customer_share} onChange={(e) => set("top_customer_share", digits(e.target.value).slice(0, 3))} />
              </Field>
            </div>
            <div className="mt-5">
              <p className="mb-2 text-[13px] font-semibold text-gray-900">Preferred banks <span className="font-normal text-slate-500">(optional)</span></p>
              <div className="flex flex-wrap gap-2">
                {BANKS.map((b) => {
                  const on = form.preferred_banks.includes(b);
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => set("preferred_banks", on ? form.preferred_banks.filter((x) => x !== b) : [...form.preferred_banks, b])}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${on ? "border-[#10662A] bg-[#E8F7EC] text-[#10662A]" : "border-slate-200 text-slate-600 hover:border-[#10662A]/40"}`}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
            </div>
            <label className={`mt-6 flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-xs leading-relaxed ${errors.consent ? "border-red-300 bg-red-50/50 text-red-700" : "border-slate-200 text-gray-600"}`}>
              <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#10662A]" checked={form.consent} onChange={(e) => set("consent", e.target.checked)} />
              <span>
                I authorise RupeeDial and its partner banks/NBFCs to contact me by call, SMS, WhatsApp or email about this business loan, as per the{" "}
                <Link to="/privacy-policy" className="font-semibold text-[#10662A] underline">Privacy Policy</Link>.
              </span>
            </label>
          </>
        )}

        {submitError && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{submitError}</p>}

        <div className="mt-6 flex gap-2">
          {part > 1 && (
            <button type="button" onClick={() => setPart(part - 1)} className="rounded-xl border border-[#10662A]/35 px-4 text-sm font-semibold text-[#10662A]">
              Back
            </button>
          )}
          <button
            type="button"
            onClick={() => void next()}
            disabled={submitting}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#10662A] py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#0c5222] disabled:opacity-60"
          >
            {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Checking…</> : <>{part < 3 ? "Continue" : "Check my business"} <ArrowRight className="h-4 w-4" /></>}
          </button>
        </div>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
          <Lock className="h-3.5 w-3.5" /> No documents needed now. A lender decides whether its credit check affects your score.
        </p>
      </div>

      <aside className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
        <div className="rounded-xl border border-green-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-gray-900">Your estimate</p>
          {estimate ? (
            <>
              <p className="mt-3 text-xs text-gray-500">{estimate.summary.facility_label} up to</p>
              <p className="text-2xl font-extrabold tabular-nums text-[#10662A]">{shortINR(estimate.summary.eligible_amount)}</p>
              <p className="mt-1 text-xs text-gray-600">
                {estimate.lenders.length} lender{estimate.lenders.length === 1 ? "" : "s"} match · grade {estimate.risk.grade}
              </p>
              {estimate.summary.requested_amount > 0 && (
                <p className={`mt-3 rounded-lg px-3 py-2 text-xs font-medium ${estimate.summary.verdict === "within" ? "bg-green-50 text-green-800" : "bg-amber-50 text-amber-800"}`}>
                  {estimate.summary.verdict === "within"
                    ? `${shortINR(estimate.summary.requested_amount)} is within your indicative limit`
                    : `${shortINR(estimate.summary.requested_amount)} is above the indicative limit`}
                </p>
              )}
            </>
          ) : (
            <p className="mt-2 text-xs leading-relaxed text-gray-500">Enter turnover and loan amount to see your estimate.</p>
          )}
        </div>
        <div className="mt-4 rounded-2xl border border-[#e2efe6] bg-white p-5 text-sm text-gray-600">
          <p className="font-semibold text-gray-900">How it works</p>
          <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs leading-relaxed">
            <li>Share basic business details — 2 minutes</li>
            <li>See limits, schemes and matching banks instantly</li>
            <li>Our expert calls you with your Case ID and handles the bank file</li>
          </ol>
        </div>
      </aside>
    </section>
  );
};

const Stat: React.FC<{ label: string; value: string; accent?: boolean; className?: string }> = ({ label, value, accent, className }) => (
  <div className="rounded-xl bg-gray-50 px-4 py-3">
    <p className="text-[11px] font-semibold uppercase text-slate-500">{label}</p>
    <p className={`mt-0.5 text-lg font-extrabold tabular-nums ${accent ? "text-[#10662A]" : className ?? "text-gray-900"}`}>{value}</p>
  </div>
);

export default BusinessEligibility;
