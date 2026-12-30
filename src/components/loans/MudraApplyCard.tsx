import React, { useMemo, useState } from "react";
import { apiUrl } from "../../config/api";

type MudraCategory = "shishu" | "kishore" | "tarun";

const LIMITS: Record<MudraCategory, number> = {
  shishu: 50000,
  kishore: 500000,
  tarun: 1000000,
};

const CATEGORIES: { key: MudraCategory; label: string; limit: string; hint: string }[] = [
  { key: "shishu", label: "Shishu", limit: "Up to ₹50,000", hint: "New or very small activity" },
  { key: "kishore", label: "Kishore", limit: "Up to ₹5 Lakh", hint: "Growing shop or service" },
  { key: "tarun", label: "Tarun", limit: "Up to ₹10 Lakh", hint: "Established micro business" },
];

type Uploaded = { kyc: File[]; bankStatement: File[]; itr: File[]; other: File[] };

interface FormState {
  fullName: string;
  email: string;
  mobile: string;
  mudraCategory: MudraCategory | "";
  loanAmount: number | "";
  location: string;
  businessType: string;
  vintage: string;
  acceptPrivacy: boolean;
  existingEmi: number | "";
  pan: string;
  aadhaar: string;
}

const empty = (): FormState => ({
  fullName: "",
  email: "",
  mobile: "",
  loanAmount: "",
  location: "",
  businessType: "",
  vintage: "",
  acceptPrivacy: false,
  existingEmi: "",
  pan: "",
  aadhaar: "",
  mudraCategory: "",
});

const field =
  "h-12 w-full rounded-xl border border-[#d8ecdd] bg-white px-4 text-sm text-[#1f1a2e] outline-none focus:border-[#10662A] focus:ring-2 focus:ring-[#10662A]/20";
const labelCls = "mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]";
const errCls = "mt-1 text-xs text-red-600";

const categoryFromAmount = (amount: number): MudraCategory | "" => {
  if (amount <= 50000) return "shishu";
  if (amount <= 500000) return "kishore";
  if (amount <= 1000000) return "tarun";
  return "";
};

const MudraApplyCard: React.FC = () => {
  const [part, setPart] = useState<1 | 2 | 3 | 4>(1);
  const [docMode, setDocMode] = useState<"later" | "now">("later");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<FormState>(empty);
  const [uploaded, setUploaded] = useState<Uploaded>({ kyc: [], bankStatement: [], itr: [], other: [] });
  const [success, setSuccess] = useState<{ applicationId: string; snapshot: FormState } | null>(null);

  const eligible = useMemo(
    () => (form.mudraCategory ? LIMITS[form.mudraCategory] : LIMITS.tarun),
    [form.mudraCategory]
  );

  const setField = (name: string, value: string | number | boolean) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setField(name, (e.target as HTMLInputElement).checked);
      return;
    }
    if (name === "mobile") {
      setField(name, value.replace(/\D/g, "").slice(0, 10));
      return;
    }
    if (name === "aadhaar") {
      setField(name, value.replace(/\D/g, "").slice(0, 12));
      return;
    }
    if (name === "pan") {
      setField(name, value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10));
      return;
    }
    if (type === "number") {
      const num = value === "" ? "" : Number(value);
      setForm((prev) => ({
        ...prev,
        [name]: num,
        ...(name === "loanAmount" && typeof num === "number" && prev.mudraCategory === ""
          ? { mudraCategory: categoryFromAmount(num) }
          : {}),
      }));
      return;
    }
    setField(name, value);
  };

  const onFiles = (e: React.ChangeEvent<HTMLInputElement>, key: keyof Uploaded) => {
    const files = e.currentTarget.files;
    if (!files) return;
    const valid = Array.from(files).filter((file) => {
      if (!["image/jpeg", "image/png", "application/pdf"].includes(file.type)) {
        alert("Only JPG, PNG or PDF");
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("Each file must be 5MB or smaller");
        return false;
      }
      return true;
    });
    setUploaded((prev) => ({ ...prev, [key]: valid }));
  };

  const amountError = () => {
    const amount = Number(form.loanAmount || 0);
    if (!form.mudraCategory) return "Select Shishu, Kishore or Tarun";
    if (!amount) return "Enter the amount you need";
    if (amount > LIMITS.tarun) return "Mudra loans go up to ₹10,00,000";
    if (amount > LIMITS[form.mudraCategory]) {
      return `${form.mudraCategory} allows up to ₹${LIMITS[form.mudraCategory].toLocaleString("en-IN")}`;
    }
    return "";
  };

  const checkAmount = () => {
    const message = amountError();
    setErrors(message ? { loanAmount: message, mudraCategory: form.mudraCategory ? "" : message } : {});
    if (!message) setPart(2);
  };

  const checkYou = () => {
    const next: Record<string, string> = {};
    if (form.fullName.trim().length < 3) next.fullName = "Enter your full name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email";
    if (!/^[6-9]\d{9}$/.test(form.mobile)) next.mobile = "Enter a valid 10-digit mobile";
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.pan)) next.pan = "Enter a valid PAN";
    if (form.aadhaar && form.aadhaar.length !== 12) next.aadhaar = "Aadhaar must be 12 digits";
    setErrors(next);
    if (!Object.keys(next).length) setPart(3);
  };

  const checkBusiness = () => {
    const next: Record<string, string> = {};
    if (!form.location.trim()) next.location = "Enter the business city";
    if (!form.businessType) next.businessType = "Select the business type";
    if (!form.vintage) next.vintage = "Select how old the business is";
    setErrors(next);
    if (!Object.keys(next).length) setPart(4);
  };

  const submit = async () => {
    const next: Record<string, string> = {};
    const amountMsg = amountError();
    if (amountMsg) next.loanAmount = amountMsg;
    if (!form.acceptPrivacy) next.acceptPrivacy = "Please accept to continue";
    setErrors(next);
    if (Object.keys(next).length || loading) return;

    setLoading(true);
    const payload = {
      ...form,
      mudraCategory: form.mudraCategory || categoryFromAmount(Number(form.loanAmount)),
      loanAmount: Number(form.loanAmount),
      existingEmi: typeof form.existingEmi === "number" ? form.existingEmi : 0,
    };
    const body = new FormData();
    body.append("loanDetails", JSON.stringify(payload));
    if (docMode === "now") {
      uploaded.kyc.forEach((f) => body.append("kyc[]", f));
      uploaded.bankStatement.forEach((f) => body.append("bankStatement[]", f));
      uploaded.itr.forEach((f) => body.append("itr[]", f));
      uploaded.other.forEach((f) => body.append("other[]", f));
    }
    try {
      const res = await fetch(apiUrl("mudra-loan/apply"), { method: "POST", headers: { Accept: "application/json" }, body });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success || !data?.applicationId) {
        alert(data?.message || "Submission failed. Please try again.");
        return;
      }
      setSuccess({ applicationId: data.applicationId, snapshot: { ...form } });
    } catch {
      alert("Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const downloadSlip = () => {
    if (!success) return;
    const snap = success.snapshot;
    const content = `MUDRA LOAN APPLICATION
Application ID : ${success.applicationId}
Date           : ${new Date().toLocaleDateString("en-IN")}
Applicant      : ${snap.fullName}
Mobile         : ${snap.mobile}
Email          : ${snap.email}
Category       : ${String(snap.mudraCategory).toUpperCase()}
Loan Amount    : ₹${Number(snap.loanAmount).toLocaleString("en-IN")}
Business Type  : ${snap.businessType}
Location       : ${snap.location}
Vintage        : ${snap.vintage}
Status         : SUBMITTED
`;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
    link.download = `Mudra_Application_${success.applicationId}.txt`;
    link.click();
  };

  const titles = ["Category and amount", "About you", "Your business", "Review and submit"];

  return (
    <section id="msme-wizard" className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-5 text-center">
        <h2 className="text-xl font-bold text-[#10662A] md:text-2xl">Mudra loan application</h2>
        <p className="mt-1 text-sm text-slate-500">Part {part} of 4 · {titles[part - 1]}</p>
      </div>
      <div className="mb-5 grid grid-cols-4 gap-2">
        {titles.map((title, index) => (
          <div key={title} className={`h-1.5 rounded-full ${index < part ? "bg-[#10662A]" : "bg-[#e7f5eb]"}`} />
        ))}
      </div>

      <div className="rounded-3xl border border-[#d8ecdd] bg-white p-5 shadow-sm md:p-7">
        {part === 1 && (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-3">
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, mudraCategory: c.key }))}
                  className={`rounded-2xl border p-4 text-left transition ${
                    form.mudraCategory === c.key
                      ? "border-[#10662A] bg-[#E8F7EC] ring-2 ring-[#10662A]/15"
                      : "border-[#d8ecdd] hover:border-[#b9dcc2]"
                  }`}
                >
                  <div className="text-sm font-bold text-[#1f1a2e]">{c.label}</div>
                  <div className="mt-1 text-xs font-semibold text-[#10662A]">{c.limit}</div>
                  <div className="mt-1 text-[11px] text-slate-500">{c.hint}</div>
                </button>
              ))}
            </div>
            <div>
              <label className={labelCls}>Amount you need (₹) *</label>
              <input className={field} type="number" name="loanAmount" min={5000} value={form.loanAmount} onChange={onChange} placeholder="For example 200000" />
              <p className="mt-1.5 text-[11.5px] text-slate-500">This category allows up to ₹{eligible.toLocaleString("en-IN")}</p>
              {errors.loanAmount && <p className={errCls}>{errors.loanAmount}</p>}
            </div>
            <div className="flex justify-end border-t border-[#eef6f0] pt-4">
              <button type="button" onClick={checkAmount} className="h-11 rounded-full bg-[#10662A] px-6 text-sm font-semibold text-white">Continue</button>
            </div>
          </div>
        )}

        {part === 2 && (
          <div className="space-y-5">
            <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Full name *</label>
                <input className={field} name="fullName" value={form.fullName} onChange={onChange} placeholder="As on PAN" />
                {errors.fullName && <p className={errCls}>{errors.fullName}</p>}
              </div>
              <div>
                <label className={labelCls}>Mobile *</label>
                <input className={field} name="mobile" inputMode="numeric" maxLength={10} value={form.mobile} onChange={onChange} placeholder="10-digit mobile" />
                {errors.mobile && <p className={errCls}>{errors.mobile}</p>}
              </div>
              <div>
                <label className={labelCls}>Email *</label>
                <input className={field} type="email" name="email" value={form.email} onChange={onChange} placeholder="name@email.com" />
                {errors.email && <p className={errCls}>{errors.email}</p>}
              </div>
              <div>
                <label className={labelCls}>PAN *</label>
                <input className={field} name="pan" maxLength={10} value={form.pan} onChange={onChange} placeholder="ABCDE1234F" />
                {errors.pan && <p className={errCls}>{errors.pan}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Aadhaar (optional)</label>
                <input className={field} name="aadhaar" inputMode="numeric" maxLength={12} value={form.aadhaar} onChange={onChange} placeholder="12 digits" />
                {errors.aadhaar && <p className={errCls}>{errors.aadhaar}</p>}
              </div>
            </div>
            <div className="flex justify-between border-t border-[#eef6f0] pt-4">
              <button type="button" onClick={() => setPart(1)} className="h-11 rounded-full border border-[#d8ecdd] px-5 text-sm font-semibold text-[#10662A]">Back</button>
              <button type="button" onClick={checkYou} className="h-11 rounded-full bg-[#10662A] px-6 text-sm font-semibold text-white">Continue</button>
            </div>
          </div>
        )}

        {part === 3 && (
          <div className="space-y-5">
            <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Business city *</label>
                <input className={field} name="location" list="mudra-cities" value={form.location} onChange={onChange} placeholder="City" />
                <datalist id="mudra-cities">
                  {["Delhi", "Mumbai", "Bangalore", "Lucknow", "Jaipur", "Bhopal"].map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
                {errors.location && <p className={errCls}>{errors.location}</p>}
              </div>
              <div>
                <label className={labelCls}>Business type *</label>
                <select className={field} name="businessType" value={form.businessType} onChange={onChange}>
                  <option value="">Select</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="trading">Trading</option>
                  <option value="services">Services</option>
                  <option value="professional">Professional services</option>
                </select>
                {errors.businessType && <p className={errCls}>{errors.businessType}</p>}
              </div>
              <div>
                <label className={labelCls}>How old is the business? *</label>
                <select className={field} name="vintage" value={form.vintage} onChange={onChange}>
                  <option value="">Select</option>
                  <option value="lt1">Less than 1 year</option>
                  <option value="1-3">1 – 3 years</option>
                  <option value="3-5">3 – 5 years</option>
                  <option value="gt5">More than 5 years</option>
                </select>
                {errors.vintage && <p className={errCls}>{errors.vintage}</p>}
              </div>
              <div>
                <label className={labelCls}>Existing EMIs per month</label>
                <input className={field} type="number" name="existingEmi" value={form.existingEmi} onChange={onChange} placeholder="0 if none" />
              </div>
            </div>
            <div className="flex justify-between border-t border-[#eef6f0] pt-4">
              <button type="button" onClick={() => setPart(2)} className="h-11 rounded-full border border-[#d8ecdd] px-5 text-sm font-semibold text-[#10662A]">Back</button>
              <button type="button" onClick={checkBusiness} className="h-11 rounded-full bg-[#10662A] px-6 text-sm font-semibold text-white">Review application</button>
            </div>
          </div>
        )}

        {part === 4 && (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["Category", `${form.mudraCategory || "—"} · ₹${Number(form.loanAmount || 0).toLocaleString("en-IN")}`, 1],
                ["You", `${form.fullName} · ${form.mobile}`, 2],
                ["Business", `${form.businessType || "—"} · ${form.location}`, 3],
              ].map(([title, value, back]) => (
                <div key={String(title)} className="rounded-2xl border border-[#e3efe6] p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#1f1a2e]">{title}</h3>
                    <button type="button" onClick={() => setPart(back as 1 | 2 | 3)} className="text-[11px] font-semibold text-[#10662A]">Edit</button>
                  </div>
                  <p className="text-sm text-slate-600">{value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#e3efe6] p-4">
              <h3 className="text-[15px] font-bold text-[#1f1a2e]">Documents</h3>
              <p className="mt-1 text-xs text-slate-500">The expert collects KYC, bank statement and ITR after the call. Upload now only if they are handy.</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {([
                  ["later", "Expert collects them", "WhatsApp or a pickup after we call"],
                  ["now", "Upload now", "KYC, bank statement, ITR, other papers"],
                ] as const).map(([mode, title, hint]) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={docMode === mode}
                    onClick={() => setDocMode(mode)}
                    className={`rounded-2xl border p-3 text-left ${docMode === mode ? "border-[#10662A] bg-[#E8F7EC] ring-2 ring-[#10662A]/15" : "border-[#d8ecdd]"}`}
                  >
                    <div className="text-sm font-semibold text-[#1f1a2e]">{title}</div>
                    <div className="text-[11px] text-slate-500">{hint}</div>
                  </button>
                ))}
              </div>
              {docMode === "now" && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {([
                    ["kyc", "KYC (PAN / Aadhaar)"],
                    ["bankStatement", "Bank statement"],
                    ["itr", "ITR / financials"],
                    ["other", "Other papers"],
                  ] as const).map(([key, text]) => (
                    <label key={key} className="block text-xs font-semibold text-[#1f1a2e]">
                      {text}
                      <input className="mt-1 block w-full text-xs" type="file" multiple accept=".jpg,.jpeg,.png,.pdf" onChange={(e) => onFiles(e, key)} />
                    </label>
                  ))}
                </div>
              )}
            </div>

            <label className="flex items-start gap-2 text-xs text-[#390A5D]">
              <input type="checkbox" name="acceptPrivacy" checked={form.acceptPrivacy} onChange={onChange} className="mt-0.5 h-4 w-4 accent-[#10662A]" />
              <span>I allow RupeeDial and its partners to contact me about this Mudra application. I accept the privacy policy.</span>
            </label>
            {errors.acceptPrivacy && <p className={errCls}>{errors.acceptPrivacy}</p>}

            <div className="flex justify-between border-t border-[#eef6f0] pt-4">
              <button type="button" onClick={() => setPart(3)} className="h-11 rounded-full border border-[#d8ecdd] px-5 text-sm font-semibold text-[#10662A]">Back</button>
              <button type="button" onClick={submit} disabled={loading} className="h-11 rounded-full bg-[#10662A] px-6 text-sm font-semibold text-white disabled:opacity-60">
                {loading ? "Submitting..." : "Submit application"}
              </button>
            </div>
          </div>
        )}
      </div>

      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="text-lg font-bold text-[#10662A]">Application received</h2>
            <p className="mt-2 text-sm text-slate-600">Reference <strong>{success.applicationId}</strong>. A Mudra specialist will call {success.snapshot.fullName} on {success.snapshot.mobile}.</p>
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={downloadSlip} className="h-10 flex-1 rounded-full bg-[#10662A] text-sm font-semibold text-white">Download slip</button>
              <button
                type="button"
                onClick={() => {
                  setSuccess(null);
                  setForm(empty());
                  setUploaded({ kyc: [], bankStatement: [], itr: [], other: [] });
                  setPart(1);
                  setDocMode("later");
                }}
                className="h-10 flex-1 rounded-full border border-[#d8ecdd] text-sm font-semibold text-[#10662A]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MudraApplyCard;
