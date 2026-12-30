import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { LoanProductConfig } from "../../data/loanProductPages";
import { apiUrl, productLoanApplyUrl } from "../../config/api";
import { LoanQuickForm, type LoanQuickValues } from "../LoanQuickForm";
import { CRM_API_URL } from "../../data/partnerPlans";
import { usePageMeta } from "../../hooks/usePageMeta";
import { loanFigureNote } from "./figureNotes";

const inputClass =
  "h-12 w-full rounded-xl border border-[#d8ecdd] bg-white px-4 text-sm text-[#1f1a2e] outline-none focus:border-[#10662A] focus:ring-2 focus:ring-[#10662A]/20";
const leadLabel = "mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]";
void leadLabel;

const sectionTitle =
  "text-2xl md:text-3xl font-extrabold text-[#10662A] mb-3 text-center";

const sectionSub =
  "text-sm md:text-base text-[#390A5D] max-w-4xl mx-auto text-center";

type FormState = Record<string, string>;

interface Props {
  config: LoanProductConfig;
}

const LoanProductPage: React.FC<Props> = ({ config }) => {
  const {
    slug,
    seo,
    hero,
    form,
    emi,
    rates,
    whatIs,
    eligibility,
    documents,
    benefits,
    faqs,
    showEmiCalculator = true,
    documentsNote,
    whyLine,
    process,
    disclosure,
    related,
  } = config;

  usePageMeta(seo.title, seo.description, `/${slug}`);

  const emptyForm = useMemo<FormState>(
    () => ({
      companyName: "",
      fullName: "",
      email: "",
      mobile: "",
      loanAmount: "",
      city: "",
      product: config.productName,
      source: slug,
      ...Object.fromEntries(
        (form.extraFields ?? []).map((f) => [f.name, ""])
      ),
    }),
    [config.productName, slug, form.extraFields]
  );

  const [formState, setFormState] = useState<FormState>(emptyForm);

  useEffect(() => {
    setFormState(emptyForm);
    setLeadPart(1);
  }, [emptyForm]);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [leadPart, setLeadPart] = useState<1 | 2>(1);

  const [emiInput, setEmiInput] = useState({
    loanAmount: emi.defaultAmount,
    rate: emi.defaultRate,
    tenure: emi.defaultTenureMonths,
  });

  const calculateEmi = () => {
    const rate = Math.min(emi.maxRate, Math.max(emi.minRate, emiInput.rate || 0));
    const n = Math.min(emi.maxTenure, Math.max(1, Math.round(emiInput.tenure || 0)));
    if (!emiInput.loanAmount || emiInput.loanAmount <= 0) return 0;
    const r = rate / 12 / 100;
    if (!r) return Math.round(emiInput.loanAmount / n);
    const emiValue =
      (emiInput.loanAmount * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1);
    return Math.round(emiValue);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name } = e.target;
    let { value } = e.target;
    if (name === "mobile") value = value.replace(/\D/g, "").slice(0, 10);
    if (name === "loanAmount") value = value.replace(/[^\d]/g, "");
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (submitting) return;
    setErrorMsg(null);
    if (
      !formState.fullName?.trim() ||
      !formState.mobile?.trim() ||
      !formState.loanAmount?.trim() ||
      !formState.city?.trim()
    ) {
      setErrorMsg("Please fill all mandatory fields");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(formState.mobile)) {
      setErrorMsg("Please enter a valid 10-digit mobile number");
      return;
    }
    const loanAmt = Number(formState.loanAmount);
    if (!loanAmt || loanAmt <= 0) {
      setErrorMsg("Please enter a valid loan amount");
      return;
    }
    if (formState.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      setErrorMsg("Please enter a valid email address");
      return;
    }

    setSubmitting(true);

    if (import.meta.env.VITE_DIRECT_CRM === "1") {
      try {
        const key =
          (import.meta.env.VITE_CRM_PUBLIC_API_KEY as string | undefined) ||
          "rupeedial-website-key-change-me";
        const res = await fetch(`${CRM_API_URL}/api/public/product-loan`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-API-Key": key },
          body: JSON.stringify({
            full_name: formState.fullName.trim(),
            mobile: formState.mobile,
            city: formState.city.trim(),
            product: config.productName,
            loan_amount: loanAmt,
          }),
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || data?.success !== true) {
          throw new Error(data?.detail || "Submission failed");
        }
        setSuccessMsg(
          data.duplicate
            ? `This number is already with RupeeDial. Reference: ${data.reference_id}`
            : `${form.successMessage} Reference: ${data.reference_id}. A specialist will call. Lender match is not done on this form.`
        );
        if (!data.duplicate) {
          setFormState(emptyForm);
          setLeadPart(1);
        }
        setTimeout(() => setSuccessMsg(null), 8000);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again or call our expert.");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const productPayload = {
      ...formState,
      product: config.productName,
      source: slug,
      slug,
    };

    // Fall back to the next endpoint only when one is unreachable or missing;
    // any reached handler may already have saved the lead, so never resubmit.
    const endpoints = [productLoanApplyUrl, apiUrl("product-loan/apply")];

    try {
      let lastError = "Submission failed";
      for (const url of endpoints) {
        let res: Response;
        try {
          res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(productPayload),
          });
        } catch {
          continue;
        }
        if (res.status === 404) continue;

        const data = await res.json().catch(() => null);
        if (data?.success === true) {
          setSuccessMsg(
            data.referenceId
              ? `${form.successMessage} Reference: ${data.referenceId}`
              : form.successMessage
          );
          setFormState(emptyForm);
          setLeadPart(1);
          setTimeout(() => setSuccessMsg(null), 6000);
          return;
        }
        lastError = data?.message || lastError;
        break;
      }
      throw new Error(lastError);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or call our expert."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const [quickNote, setQuickNote] = useState("");
  const [quickDone, setQuickDone] = useState("");
  const [quickBusy, setQuickBusy] = useState(false);
  const openQuick = async (values: LoanQuickValues) => {
    setQuickNote("");
    setQuickBusy(true);
    const productPayload = {
      fullName: values.fullName.trim(),
      mobile: values.mobile,
      email: values.email.trim(),
      city: values.city.trim(),
      loanAmount: values.loanAmount,
      employmentType: values.employmentType,
      monthlyIncome: values.income,
      existingEmi: values.existingEmi,
      purpose: values.purpose,
      product: config.productName,
      source: slug,
      slug,
    };
    try {
      let lastError = "Submission failed";
      const endpoints = [productLoanApplyUrl, apiUrl("product-loan/apply")];
      for (const url of endpoints) {
        let res: Response;
        try {
          res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(productPayload),
          });
        } catch {
          continue;
        }
        if (res.status === 404) continue;
        const data = await res.json().catch(() => null);
        if (data?.success === true) {
          setQuickDone(data.referenceId || data.leadId || "received");
          return;
        }
        lastError = data?.message || lastError;
        break;
      }
      throw new Error(lastError);
    } catch (err) {
      setQuickNote(err instanceof Error ? err.message : "Could not submit");
    } finally {
      setQuickBusy(false);
    }
  };

  void successMsg;
  void errorMsg;
  void leadPart;
  void handleChange;
  void handleSubmit;

  const FeatureIcon = ({ icon: Icon }: { icon: LucideIcon }) => (
    <Icon className="mx-auto mb-3 text-[#10662A] w-8 h-8" />
  );

  return (
    <main className="bg-green-50">
      <section className="bg-[#F5FFF8] border-b border-slate-100">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-10 px-4 py-10 md:flex-row">
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center rounded-full border border-[#d8efe6] bg-white px-3 py-1 text-xs font-semibold text-[#10662A]">
              {hero.badge}
            </span>
            <h1 className="mb-3 mt-4 text-3xl font-extrabold leading-tight text-[#390A5D] md:text-5xl">
              {hero.title}
            </h1>
            <p className="text-[#390A5D] mb-6 leading-relaxed max-w-lg">
              {hero.description}
            </p>
            <ul className="space-y-3 text-sm text-[#390A5D] max-w-lg">
              {hero.bullets.map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#10662A] mt-0.5 flex-shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#390A5D]">
              {(hero.trust?.chips ?? ["✔ No hidden charges", "✔ Soft enquiry only", "✔ Quick processing"]).map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
            <ul className="mt-4 space-y-2 text-left text-xs text-[#390A5D]">
              <li className="flex items-start gap-2">
                🔒 <span>{hero.trust?.credit ?? "100% Secure — No impact on credit score"}</span>
              </li>
              <li className="flex items-start gap-2">
                ⏱️{" "}
                <span>
                  {hero.trust?.call ?? (
                    <>
                      Our loan expert will call you within <b>24 working hours</b>
                    </>
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2 text-[11px] text-slate-400 leading-relaxed">
                📜{" "}
                <span>
                  By submitting this form, you agree to be contacted by
                  RupeeDial and its partner banks/NBFCs for loan assistance as
                  per our privacy policy.
                </span>
              </li>
            </ul>
            <a href="/expert" className="mt-6 inline-flex items-center justify-center rounded-full border border-[#cfe6d6] bg-white px-6 py-3 text-sm font-semibold text-[#10662A]">
              Talk to Loan Expert
            </a>
          </div>

          <div className="w-full h-fit w-full max-w-[440px] shrink-0 self-start md:w-[440px]">
            <LoanQuickForm
              eyebrow={config.productName}
              title={form.title}
              notice={quickNote}
              done={quickDone}
              busy={quickBusy}
              onSubmit={openQuick}
            />
          </div>
        </div>
      </section>

      {showEmiCalculator && (
        <section className="py-6 bg-[#F5FFF8] border-t border-slate-200">
          <h2 className={sectionTitle}>{config.productName} EMI Calculator</h2>
          <p className={sectionSub}>{emi.subtitle}</p>
          <div className="max-w-4xl mx-auto mt-8 grid md:grid-cols-3 gap-6 px-4">
            <div>
              <label className="block mb-1 text-sm font-semibold text-[#390A5D]">
                Loan Amount (₹)
              </label>
              <input
                type="number"
                className={inputClass}
                value={emiInput.loanAmount}
                onChange={(e) =>
                  setEmiInput({
                    ...emiInput,
                    loanAmount: Number(e.target.value),
                  })
                }
              />
            </div>
            <div>
              <label className="block mb-1 text-sm font-semibold text-[#390A5D]">
                {emi.illustrativeRate ? "Illustrative rate (% p.a.)" : "Interest Rate (% p.a.)"}
              </label>
              <input
                type="number"
                min={emi.minRate}
                max={emi.maxRate}
                step={0.1}
                className={inputClass}
                value={emiInput.rate}
                onChange={(e) =>
                  setEmiInput({ ...emiInput, rate: Number(e.target.value) })
                }
                onBlur={() =>
                  setEmiInput((prev) => ({
                    ...prev,
                    rate: Math.min(emi.maxRate, Math.max(emi.minRate, prev.rate || emi.minRate)),
                  }))
                }
              />
            </div>
            <div>
              <label className="block mb-1 text-sm font-semibold text-[#390A5D]">
                Tenure (Months)
              </label>
              <input
                type="number"
                min={emi.minTenure}
                max={emi.maxTenure}
                className={inputClass}
                value={emiInput.tenure}
                onChange={(e) =>
                  setEmiInput({
                    ...emiInput,
                    tenure: Number(e.target.value),
                  })
                }
                onBlur={() =>
                  setEmiInput((prev) => ({
                    ...prev,
                    tenure: Math.min(
                      emi.maxTenure,
                      Math.max(emi.minTenure, Math.round(prev.tenure || emi.minTenure))
                    ),
                  }))
                }
              />
            </div>
          </div>
          <div className="text-center mt-6">
            <div className="inline-block bg-white border-2 border-[#10662A] rounded-2xl px-8 py-5 shadow-md">
              <p className="text-sm text-[#390A5D]">Estimated Monthly EMI</p>
              <p className="text-2xl font-extrabold text-[#10662A]">
                ₹ {calculateEmi().toLocaleString("en-IN")}
              </p>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-slate-500 px-4">
            {emi.illustrativeRate
              ? "The rate in this box is an illustration so the calculator can run. It is not a lender quote. The lender sets the rate, the fee and the approval."
              : "EMI shown is indicative. Final terms depend on bank approval & credit profile."}
          </p>
        </section>
      )}

      <section className="py-6 px-4">
        <h2 className={sectionTitle}>Interest Rates & Charges</h2>
        <p className={sectionSub + " mb-6"}>{rates.note}</p>
        <div className="max-w-4xl mx-auto overflow-x-auto">
          <table className="w-full text-sm border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
            <thead>
              <tr className="bg-[#10662A] text-white">
                <th className="px-4 py-3 text-left font-semibold">Parameter</th>
                <th className="px-4 py-3 text-left font-semibold">Typical Range</th>
              </tr>
            </thead>
            <tbody>
              {rates.rows.map((row, i) => (
                <tr
                  key={row.label}
                  className={i % 2 === 0 ? "bg-white" : "bg-[#f5fcf7]"}
                >
                  <td className="px-4 py-3 text-[#390A5D] font-medium border-t border-slate-100">
                    {row.label}
                  </td>
                  <td className="px-4 py-3 text-slate-600 border-t border-slate-100">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-4 max-w-4xl px-4 text-xs leading-relaxed text-slate-500">{loanFigureNote}</p>
      </section>

      <section className="py-6">
        <h2 className={sectionTitle}>{whatIs.title}</h2>
        <p className={sectionSub}>{whatIs.description}</p>
        <div className="max-w-5xl mx-auto mt-8 grid md:grid-cols-3 gap-6 px-4">
          {whatIs.cards.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="border bg-white rounded-xl p-6 text-center shadow-sm"
            >
              <FeatureIcon icon={Icon} />
              <h3 className="font-semibold text-[#390A5D] mb-2">{title}</h3>
              <p className="text-sm text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F5FFF8] py-6">
        <h2 className={sectionTitle}>{config.productName} Eligibility</h2>
        <div className="max-w-4xl mx-auto mt-8 grid md:grid-cols-2 gap-6 px-4">
          {eligibility.map((e) => (
            <div
              key={e}
              className="flex items-start gap-3 border rounded-lg p-4 bg-white shadow-sm"
            >
              <ShieldCheck className="text-[#10662A] w-5 h-5 mt-1 flex-shrink-0" />
              <p className="text-sm text-[#390A5D]">{e}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-6">
        <h2 className={sectionTitle}>{documentsNote ? "Documents a lender may ask for" : "Documents Required"}</h2>
        {documentsNote ? <p className={`${sectionSub} mt-2 px-4`}>{documentsNote}</p> : null}
        <div className="max-w-4xl mx-auto mt-8 grid md:grid-cols-2 gap-6 px-4 text-sm text-[#390A5D]">
          <ul className="space-y-2 list-disc pl-5">
            {documents.left.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <ul className="space-y-2 list-disc pl-5">
            {documents.right.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-6 bg-green-50">
        <h2 className={sectionTitle}>Key Features & Benefits</h2>
        <div className="max-w-5xl mx-auto mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4 px-4">
          {benefits.map((b) => (
            <div
              key={b}
              className="border bg-white rounded-xl p-5 shadow-sm text-sm text-[#390A5D] flex gap-2"
            >
              <CheckCircle className="w-5 h-5 text-[#10662A] flex-shrink-0" />
              <span>{b}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-6 bg-[#F5FFF8]">
        <h2 className={sectionTitle}>Why Choose RupeeDial</h2>
        <div className="max-w-5xl mx-auto mt-6 grid md:grid-cols-3 gap-6 px-4 text-sm text-[#390A5D]">
          <div className="border bg-white rounded-xl p-6 shadow-sm">
            ✓ Compare 50+ banks & NBFCs in one place
          </div>
          <div className="border bg-white rounded-xl p-6 shadow-sm">
            ✓ Dedicated relationship manager support
          </div>
          <div className="border bg-white rounded-xl p-6 shadow-sm">
            {whyLine ?? "✓ Transparent process with faster turnaround"}
          </div>
        </div>
      </section>

      <section className="py-6 border-t text-center px-4">
        <h2 className="text-2xl font-bold text-[#10662A] mb-3">{hero.ctaTitle}</h2>
        <p className="text-sm text-[#390A5D] mb-5">{hero.ctaSubtitle}</p>
        <Link
          to="/expert"
          className="inline-block bg-[#10662A] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#0D4F20] transition"
        >
          Talk to {config.productName} Expert
        </Link>
      </section>

      {process && process.length > 0 ? (
        <section className="py-6">
          <h2 className={sectionTitle}>How an enquiry moves</h2>
          <ol className="max-w-3xl mx-auto mt-6 space-y-3 px-4 text-sm text-[#390A5D] list-decimal pl-8">
            {process.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      ) : null}

      <section className="pb-10 bg-[#F5FFF8]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-xl font-bold text-[#10662A] text-center mb-4">
            {config.productName} – FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="bg-white border rounded-lg p-4"
              >
                <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
                  {faq.q}
                </summary>
                <p className="mt-2 text-xs text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
          {disclosure && (
            <p className="mt-6 text-center text-xs text-slate-600">
              {disclosure}
              {related && related.length > 0 && (
                <>
                  {" "}
                  Related pages:{" "}
                  {related.map((link, i) => (
                    <span key={link.href}>
                      {i > 0 && ", "}
                      <Link className="font-semibold text-[#10662A]" to={link.href}>{link.label}</Link>
                    </span>
                  ))}
                  .
                </>
              )}
            </p>
          )}
        </div>
      </section>
    </main>
  );
};

export default LoanProductPage;
