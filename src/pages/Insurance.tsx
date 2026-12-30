// src/pages/Insurance.tsx
import React, { useState } from "react";
import { apiUrl } from "../config/api";
import { LoanQuickForm, type LoanQuickValues } from "../components/LoanQuickForm";
import { LoanHeroCopy } from "../components/LoanHeroCopy";
import { insuranceFigureNote } from "../components/loans/figureNotes";
import { usePageMeta } from "../hooks/usePageMeta";
import jsPDF from "jspdf";

type InsuranceType = "health" | "life" | "motor" | "term" | "travel" | "";

interface UserDetails {
  fullName: string;
  email: string;
  mobile: string;
  city: string;
  age: string;
  insuranceType: InsuranceType;
  coverageType: "individual" | "family" | "";
  members: string;
  sumInsured: string;
  preExisting: "yes" | "no";
  smoker: "yes" | "no";
  existingEmi: string; // ✅ optional EMIs
}

interface Plan {
  id: string;
  name: string;
  sumInsuredLabel: string;
  premiumLabel: string;
  coverageLabel: string;
  cashlessHospitals: string;
  claimSettlement: string;
  note: string;
}

const basePlans: Plan[] = [
  {
    id: "plan1",
    name: "HDFC ERGO Health Insurance",
    sumInsuredLabel: "₹ 5,00,000",
    premiumLabel: "₹ 8,200",
    coverageLabel: "Family Floater",
    cashlessHospitals: "10,000+",
    claimSettlement: "97%",
    note: "No claim bonus, day care procedures & more.",
  },
  {
    id: "plan2",
    name: "ICICI Lombard Health Insurance",
    sumInsuredLabel: "₹ 5,00,000",
    premiumLabel: "₹ 7,900",
    coverageLabel: "Individual",
    cashlessHospitals: "8,500+",
    claimSettlement: "96%",
    note: "In-house claim settlement support.",
  },
  {
    id: "plan3",
    name: "Star Health Family Insurance",
    sumInsuredLabel: "₹ 10,00,000",
    premiumLabel: "₹ 13,500",
    coverageLabel: "Family Floater",
    cashlessHospitals: "12,000+",
    claimSettlement: "96%",
    note: "Good for families with parents included.",
  },
];

const cities = [
  "Delhi",
  "Mumbai",
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Pune",
  "Kolkata",
  "Ahmedabad",
];

const InsurancePage: React.FC = () => {
  usePageMeta(
    "Insurance Online – Compare Health & Loan Cover | RupeeDial",
    "Explore health insurance and loan-protection cover. RupeeDial helps you request a quote. The insurer decides the premium, the cover and whether to issue the policy.",
    "/insurance"
  );

  const insuranceTypeLabel: Record<InsuranceType, string> = {
    health: "Health Insurance",
    term: "Loan Protection / Term Insurance",
    life: "Life Insurance",
    motor: "Motor Insurance",
    travel: "Travel Insurance",
    "": "-",
  };

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [coverPart, setCoverPart] = useState<1 | 2>(1);
  const [loadingQuotes, setLoadingQuotes] = useState(false);
  const [submittingApp, setSubmittingApp] = useState(false);
  const [confirmDetails, setConfirmDetails] = useState(false);
  const [referenceId, setReferenceId] = useState<string>("");
  const [userDetails, setUserDetails] = useState<UserDetails>({
    fullName: "",
    email: "",
    mobile: "",
    city: "",
    age: "",
    insuranceType: "",
    coverageType: "",
    members: "1",
    sumInsured: "500000",
    preExisting: "no",
    smoker: "no",
    existingEmi: "",
  });
  const [plans, setPlans] = useState<Plan[]>(basePlans);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const selectedPlan = plans.find((p) => p.id === selectedPlanId) || null;
function downloadSlip() {
  if (!selectedPlan) {
    alert("No plan found to download.");
    return;
  }

  const doc = new jsPDF();

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("RUPEEDIAL – INSURANCE REQUEST SLIP", 105, 20, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 30);

  doc.line(14, 34, 196, 34);

  let y = 45;

  doc.text(`Name: ${userDetails.fullName}`, 14, y); y += 7;
  doc.text(`Mobile: +91 ${userDetails.mobile}`, 14, y); y += 7;
  doc.text(`City: ${userDetails.city}`, 14, y); y += 7;

  doc.line(14, y, 196, y);
  y += 8;

  doc.text(
    `Insurance Type: ${insuranceTypeLabel[userDetails.insuranceType]}`,
    14,
    y
  ); y += 7;

  doc.text(
    `Sum Insured: ₹ ${Number(userDetails.sumInsured).toLocaleString("en-IN")}`,
    14,
    y
  ); y += 7;

  doc.line(14, y, 196, y);
  y += 8;

  doc.text(`Selected Plan: ${selectedPlan.name}`, 14, y); y += 7;
  doc.text(`Yearly Premium: ${selectedPlan.premiumLabel}`, 14, y); y += 10;

  doc.setFontSize(9);
  doc.text(
    "This is a system-generated slip confirming your insurance request. "
    + "Final policy issuance is subject to insurer underwriting and approval.",
    14,
    y,
    { maxWidth: 180 }
  );

  doc.save("Rupeedial_Insurance_Request.pdf");
}

  // approx premium calculation
  const estimatedPremium = (() => {
    const si = parseFloat(userDetails.sumInsured || "0");
    if (!si || si <= 0) return "₹ 0";

    let riskFactor = 1;
    if (userDetails.smoker === "yes") riskFactor += 0.2;
    if (userDetails.preExisting === "yes") riskFactor += 0.25;

    const approx = Math.round(si * 0.014 * riskFactor);
    return `₹ ${approx.toLocaleString("en-IN")} (indicative)`;
  })();
function scrollTopSmooth() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}


  const progressPercent = step * 25;

  function handleChange<K extends keyof UserDetails>(
    key: K,
    value: UserDetails[K]
  ) {
    setUserDetails((prev) => ({ ...prev, [key]: value }));
  }

  function validateStep1(): boolean {
    const {
      fullName,
      email,
      mobile,
      city,
      age,
      insuranceType,
      coverageType,
      sumInsured,
    } = userDetails;

    if (
      !fullName.trim() ||
      !email.trim() ||
      !mobile.trim() ||
      !city ||
      !age.trim() ||
      !insuranceType ||
      !coverageType ||
      !sumInsured.trim()
    ) {
      alert("Please fill all required fields.");
      return false;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return false;
    }

    const ageNum = Number(age);
    if (Number.isNaN(ageNum) || ageNum < 18 || ageNum > 75) {
      alert("Please enter valid age between 18 and 75.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address.");
      return false;
    }

    if (Number(String(sumInsured).replace(/[^\d]/g, "")) < 100000) {
      alert("Minimum sum insured is ₹1,00,000.");
      return false;
    }

    return true;
  }
async function handleNextFromStep1() {
  if (
    userDetails.insuranceType !== "health" &&
    userDetails.insuranceType !== "term"
  ) {
    alert(
      "Currently, Rupeedial assists with Health and Loan Protection insurance plans only."
    );
    return;
  }

  if (!validateStep1()) return;

 setLoadingQuotes(true);
setStep(2);
scrollTopSmooth();


  try {
    const res = await fetch(apiUrl("insurance/get-quotes"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userDetails),
      }
    );

    const data = await res.json();

    // ✅ backend ready hoga tab use hoga
    if (data?.success && Array.isArray(data.plans)) {
      const fixRupee = (v: unknown) => (typeof v === "string" ? v.replace(/â‚¹/g, "₹") : v);
      setPlans(
        data.plans.map((plan: Record<string, unknown>) =>
          Object.fromEntries(Object.entries(plan).map(([k, v]) => [k, fixRupee(v)]))
        )
      );
    } else {
      // 🔥 fallback (MOST IMPORTANT)
      setPlans(basePlans);
    }
  } catch {
    // 🔥 backend down / not ready
    setPlans(basePlans);
  } finally {
    setLoadingQuotes(false);
  }
}



  function handleSelectPlan(id: string) {
    setSelectedPlanId(id);
  }

  function handleNextFromStep2() {
    if (!selectedPlan) {
      alert("Please select a plan first.");
      return;
    }
    setStep(3);
scrollTopSmooth();
  }

  async function handleSubmitApplication() {
  if (submittingApp) return;
  if (!selectedPlan) {
    alert("Please select a plan first.");
    return;
  }

  setSubmittingApp(true);
  try {
    const res = await fetch(
      apiUrl("insurance/apply")
,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userDetails,
          selectedPlan,
        }),
      }
    );

    const data = await res.json().catch(() => null);

    if (!res.ok || !data?.success || !data?.referenceId) {
      throw new Error(data?.message || "Submission failed");
    }

    setReferenceId(data.referenceId);
    setStep(4);
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (err) {
  const message =
    err instanceof Error ? err.message : "Submission failed";
  alert(message);
} finally {
  setSubmittingApp(false);
}

}
function resetWizard() {
setStep(1);
setSelectedPlanId(null);
setReferenceId("");
scrollTopSmooth();

}

  // ✅ same green input style as Home / LAP
  const inputClass =
    "w-full rounded-md border border-[#B0E9B2] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#B0E9B2] focus:border-[#B0E9B2]";
  const selectClass =
    "w-full rounded-md border border-[#B0E9B2] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#B0E9B2] focus:border-[#B0E9B2]";

  const [quoteNote, setQuoteNote] = useState("");
  const [quoteDone, setQuoteDone] = useState("");
  const [quoteBusy, setQuoteBusy] = useState(false);
  const submitQuote = async (values: LoanQuickValues) => {
    setQuoteNote("");
    setQuoteBusy(true);
    try {
      const res = await fetch(apiUrl("insurance/apply"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userDetails: {
            fullName: values.fullName.trim(),
            email: values.email.trim(),
            mobile: values.mobile,
            city: values.city.trim(),
            insuranceType: values.extra === "Loan protection" ? "term" : "health",
            coverageType: values.employmentType === "self-employed" ? "individual" : "family",
            sumInsured: values.loanAmount,
            existingEmi: values.existingEmi,
            members: "1",
            smoker: "no",
            preExisting: "no",
          },
          selectedPlan: { name: "To be matched", premiumLabel: "" },
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) throw new Error(data?.message || "Could not submit");
      setQuoteDone(data.referenceId || "received");
    } catch (err) {
      setQuoteNote(err instanceof Error ? err.message : "Could not submit");
    } finally {
      setQuoteBusy(false);
    }
  };

  return (
    <main className="bg-white text-[#390A5D]">
      {/* Hero */}
      <section className="bg-[#F5FFF8] border-b border-[#d8efe6]">
        <div className="max-w-6xl mx-auto px-4 py-10 md:py-12">
          <div className="flex flex-col items-start gap-8 md:flex-row md:gap-10">
            {/* left */}
            <div className="min-w-0 flex-1">
              <LoanHeroCopy
                badge="Insurance"
                title="Insurance Online – Health and Loan Cover"
                description="Request a health or loan-protection quote. The insurer decides the premium and whether to issue the policy."
                points={[
                  "Health cover",
                  "Loan protection cover",
                  "The insurer confirms the premium after review",
                ]}
                chips={["The insurer sets the premium", "RupeeDial does not issue the policy", "Call time is not fixed"]}
                notes={{
                  credit: "An insurer decides what it checks before issuing a policy.",
                  call: "A specialist calls after you request a quote. The time is not fixed.",
                }}
                context={insuranceFigureNote}
              />
            </div>
            <div className="w-full h-fit w-full max-w-[440px] shrink-0 self-start md:w-[440px]">
              <LoanQuickForm
                eyebrow="Insurance"
                title="Request a quote"
                extraLabel="Cover"
                extraOptions={[{ value: "Health", label: "Health" }, { value: "Loan protection", label: "Loan protection" }]}
                notice={quoteNote}
                done={quoteDone}
                busy={quoteBusy}
                onSubmit={submitQuote}
              />
            </div>
          </div>
        </div>
      </section>
      {/* Wizard */}
      <section className="hidden py-10 md:py-12 bg-white" id="insurance-wizard">
        <div className="max-w-6xl mx-auto px-4">
          {/* steps header */}
          <div className="bg-[#f5fff8] rounded-xl shadow-sm border border-slate-100 p-4 md:p-6 mb-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 text-xs md:text-sm font-semibold">
              {[
                "Choose Plan & Details",
                "View Best Quotes",
                "Share Details",
                "Confirmation",
              ].map((label, index) => {
                const idx = (index + 1) as 1 | 2 | 3 | 4;
                const isActive = step === idx;
                const isCompleted = step > idx;
                const baseClasses =
                  "flex items-center justify-center rounded-xl px-3 py-2 md:py-3 text-center transition";
                let stateClasses = "";
                if (isCompleted) {
                  stateClasses = "bg-[#10662A] text-white";
                } else if (isActive) {
                  stateClasses = "bg-[#390A5D] text-white";
                } else {
                  stateClasses =
                    "bg-slate-100 text-[#390A5D] border border-slate-200";
                }
                return (
                  <div key={label} className={`${baseClasses} ${stateClasses}`}>
                    {isCompleted ? "✓ " : `${idx}. `} {label}
                  </div>
                );
              })}
            </div>

            {/* progress */}
            <div className="mt-4 h-1.5 w-full rounded-full bg-[#f5fff8] overflow-hidden">
              <div
                className="h-full bg-[#10662A] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* STEP 1 – same green style as Home Loan */}
          {step === 1 && (
            <div className="bg-[#f5fff8] rounded-xl shadow-sm border border-slate-100 p-4 md:p-6 space-y-6">
              {/* summary strip */}
              <div className="bg-[#B0E9B2] rounded-lg p-4 md:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm text-[#10662A] text-sm font-bold">
                    ₹
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#390A5D] uppercase tracking-wide">
                      Coverage Summary
                    </p>
                    <p className="text-[13px] text-[#390A5D]">
                      Select sum insured to see an approximate yearly premium.
                    </p>
                    <p className="text-[10px] text-[#390A5D]/70">
                      Final premium may vary after insurer underwriting & medical review
                    </p>

                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-[#390A5D]">
                    Estimated Yearly Premium (Indicative)
                  </p>
                  <p className="font-semibold text-sm md:text-base text-[#10662A]">
                    {estimatedPremium}
                  </p>
                </div>
              </div>
              {userDetails.existingEmi && (
                <div className="rounded-lg bg-white border border-[#d8efe6] p-3 text-xs text-[#390A5D]">
                  <p className="font-semibold text-[#10662A]">
                    EMI Impact Insight
                  </p>
                  <p>
                    Your existing monthly EMI is ₹{" "}
                    {Number(userDetails.existingEmi).toLocaleString("en-IN")}. Insurance
                    premium is paid yearly and does not significantly affect your loan EMI
                    or loan eligibility.
                  </p>
                </div>
              )}

              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleNextFromStep1();
                }}
              >
                <p className="text-xs font-semibold text-[#10662A]">Part {coverPart} of 2 · {coverPart === 1 ? "Coverage" : "About you"}</p>
                {coverPart === 1 && (
                <>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-[#390A5D]">
                      Insurance Type *
                    </label>
                    <select
                      className={selectClass}
                      value={userDetails.insuranceType}
                      onChange={(e) =>
                        handleChange(
                          "insuranceType",
                          e.target.value as InsuranceType
                        )
                      }
                    >
                      <option value="">Select type</option>
                      <option value="health">Health Insurance (Recommended with Loans)</option>
                      <option value="term">Loan Protection / Term Insurance</option>

                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1 text-[#390A5D]">
                      Sum Insured (₹) *
                    </label>
                    <input
                      type="number"
                      min={100000}
                      className={inputClass}
                      value={userDetails.sumInsured}
                      onChange={(e) =>
                        handleChange("sumInsured", e.target.value)
                      }
                    />
                    <p className="mt-1 text-[11px] text-[#390A5D]">
                      Minimum ₹1,00,000
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1 text-[#390A5D]">
                      Coverage Type *
                    </label>
                    <select
                      className={selectClass}
                      value={userDetails.coverageType}
                      onChange={(e) =>
                        handleChange(
                          "coverageType",
                          e.target.value as UserDetails["coverageType"]
                        )
                      }
                    >
                      <option value="">Select</option>
                      <option value="individual">Individual</option>
                      <option value="family">Family Floater</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs grid grid-cols-1 md:grid-cols-2 gap-4 font-semibold mb-1 text-[#390A5D]">
                      Do you smoke / consume tobacco?
                    </label>
                    <select
                      className={selectClass}
                      value={userDetails.smoker}
                      onChange={(e) =>
                        handleChange(
                          "smoker",
                          e.target.value as UserDetails["smoker"]
                        )
                      }
                    >
                      <option value="no">No</option>
                      <option value="yes">Yes</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (!userDetails.insuranceType || !userDetails.coverageType || Number(userDetails.sumInsured) < 100000) {
                        alert("Select the cover type and a sum insured of at least ₹1,00,000");
                        return;
                      }
                      setCoverPart(2);
                    }}
                    className="rounded-full bg-[#10662A] px-6 py-2.5 text-sm font-semibold text-white"
                  >
                    Continue
                  </button>
                </div>
                </>
                )}

                {coverPart === 2 && (
                <>
                {/* personal info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-[#390A5D]">
                      Full Name*
                    </label>
                    <input
                      type="text"
                      className={inputClass}
                      value={userDetails.fullName}
                      onChange={(e) =>
                        handleChange("fullName", e.target.value)
                      }
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-[#390A5D]">
                      Email Address*
                    </label>
                    <input
                      type="email"
                      className={inputClass}
                      value={userDetails.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="name@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-[#390A5D]">
                      Mobile Number*
                    </label>
                    <input
                      type="tel"
                      maxLength={10}
                      className={inputClass}
                      value={userDetails.mobile}
                      onChange={(e) =>
                        handleChange(
                          "mobile",
                          e.target.value.replace(/\D/g, "")
                        )
                      }
                      placeholder="10-digit mobile number"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-[#390A5D]">
                      City*
                    </label>
                    <select
                      className={selectClass}
                      value={userDetails.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                    >
                      <option value="">Select City</option>
                      {cities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* age + members */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-[#390A5D]">
                      Primary Insured Age*
                    </label>
                    <input
                      type="number"
                      min={18}
                      max={75}
                      className={inputClass}
                      value={userDetails.age}
                      onChange={(e) => handleChange("age", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-[#390A5D]">
                      No. of Members
                    </label>
                    <select
                      className={selectClass}
                      value={userDetails.members}
                      onChange={(e) =>
                        handleChange("members", e.target.value)
                      }
                    >
                      <option value="1">1 (Self)</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5+</option>
                    </select>
                  </div>
                </div>

                {/* Pre-existing + EMIs */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-[#390A5D]">
                      Pre-existing Disease
                    </label>
                    <select
                      className={selectClass}
                      value={userDetails.preExisting}
                      onChange={(e) =>
                        handleChange(
                          "preExisting",
                          e.target.value as UserDetails["preExisting"]
                        )
                      }
                    >
                      <option value="no">No</option>
                      <option value="yes">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-[#390A5D]">
                      Existing EMIs (total per month – optional)
                    </label>
                    <input
                      type="number"
                      min={0}
                      className={inputClass}
                      value={userDetails.existingEmi}
                      onChange={(e) =>
                        handleChange("existingEmi", e.target.value)
                      }
                      placeholder="Eg. 8,000"
                    />
                  </div>
                </div>

                {/* smoker + consent */}
                <div className="grid grid-cols-1 md:grid-cols-1 gap-4">

                  <div className="flex items-center mt-6 md:mt-8 text-xs text-[#390A5D]">
                    <input
                      id="policy-consent"
                      type="checkbox"
                      className="h-4 w-4 rounded border-[#B0E9B2] text-[#10662A] focus:ring-[#B0E9B2]"
                      required
                    />
                    <label
                      htmlFor="policy-consent"
                      className="ml-2 leading-relaxed"
                    >
                      I authorize Rupeedial / its partners to call or email me
                      for insurance assistance. I agree to the{" "}
                      <a
  href="/privacy-policy"
  target="_blank"
  className="underline underline-offset-2 text-[#10662A]"
>
  privacy policy
</a>

                      .
                    </label>
                  </div>
                </div>

                <div className="flex flex-wrap justify-between gap-3 pt-2">
                  <button type="button" onClick={() => setCoverPart(1)} className="rounded-full border border-[#d8ecdd] px-5 py-2.5 text-sm font-semibold text-[#10662A]">
                    Back
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-[#10662A] px-6 py-2.5 text-sm font-semibold text-white shadow-sm"
                  >
                    View Best Quotes
                  </button>
                </div>
                </>
                )}
              </form>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="bg-white rounded-2xl shadow-md border border-[#d8efe6] p-4 md:p-6 space-y-6">
              {loadingQuotes ? (
                <div className="flex flex-col items-center justify-center py-10 gap-3">
                  <div className="h-10 w-10 rounded-full border-2 border-[#10662A] border-t-transparent animate-spin" />
                  <p className="text-sm text-[#390A5D]">
                    Checking plans across insurers…
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 rounded-xl border border-[#d8efe6] bg-[#F5FFF8] px-4 py-3">
                 

                    <div>
                      <p className="text-xs font-semibold text-[#10662A] uppercase tracking-wide">
                        Plans Available
                      </p>
                      <p className="text-[13px] text-[#390A5D]">
                        Based on your details, a specialist can share insurer options.
                        The insurer decides which plan to offer.
                      </p>
                      <p className="text-xs text-[#390A5D] mt-1">
                        These are sample plans on this page. An insurer confirms the plan and the premium.
                      </p>

                    </div>
                    <div className="text-right">
                      <p className="text-[11px] text-[#390A5D]/80">
                        Sum Insured
                      </p>
                      <p className="font-semibold text-sm text-[#10662A]">
                        ₹{" "}
                        {(
                          parseFloat(userDetails.sumInsured || "500000") ||
                          500000
                        ).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {plans.map((plan) => {
                      const isSelected = plan.id === selectedPlanId;
                      return (
                        <div
                          key={plan.id}
                          className={`rounded-2xl border px-4 py-4 md:px-5 md:py-4 transition cursor-pointer ${isSelected
                              ? "border-[#10662A] bg-[#F5FFF8] shadow-sm"
                              : "border-slate-200 bg-white hover:border-[#10662A]/60 hover:shadow-sm"
                            }`}
                          onClick={() => handleSelectPlan(plan.id)}
                        >
                          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                            <div>
                              <h3 className="text-sm md:text-base font-semibold text-[#390A5D]">
                                {plan.name}
                              </h3>
                              <p className="mt-1 text-[12px] text-[#390A5D]">
                                {plan.note}
                              </p>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs md:text-sm text-[#390A5D]">
                              <div>
                                <p className="opacity-70">Sum Insured</p>
                                <p className="font-semibold">
                                  {plan.sumInsuredLabel}
                                </p>
                              </div>
                              <div>
                                <p className="opacity-70">Yearly Premium</p>
                                <p className="font-semibold">
                                  {plan.premiumLabel}
                                </p>
                              </div>
                              <div>
                                <p className="opacity-70">Coverage Type</p>
                                <p className="font-semibold">
                                  {plan.coverageLabel}
                                </p>
                              </div>
                              <div>
                                <p className="opacity-70">Cashless Hospitals</p>
                                <p className="font-semibold">
                                  {plan.cashlessHospitals}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                  </div>

                  <div className="flex flex-wrap justify-center md:justify-between gap-3 pt-2">
                    <button
                      type="button"
                      className="inline-flex items-center rounded-lg border border-[#390A5D] bg-white px-4 py-2 text-sm font-semibold text-[#390A5D] hover:bg-[#F5FFF8]"
                      onClick={() => setStep(1)}
                    >
                      ← Back to details
                    </button>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        className="inline-flex items-center rounded-lg border border-amber-400 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800 hover:bg-amber-100"
                        onClick={handleNextFromStep1}
                      >
                        Recalculate
                      </button>
                      <button
                        type="button"
                        className="inline-flex items-center rounded-lg bg-[#10662A] px-4 py-2 text-sm font-semibold text-white shadow-sm disabled:opacity-60"
                        disabled={!selectedPlan}
                        onClick={handleNextFromStep2}
                      >
                        Proceed with selected plan →
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && selectedPlan && (
            <div className="bg-white rounded-2xl shadow-md border border-[#d8efe6] p-4 md:p-6 space-y-6">
              <div className="rounded-2xl border border-[#10662A] bg-[#F5FFF8] px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#10662A] uppercase tracking-wide">
                    Selected Plan
                  </p>
                  <p className="text-sm font-semibold text-[#390A5D]">
                    {selectedPlan.name}
                  </p>
                  <p className="mt-1 text-[12px] text-[#390A5D]">
                    Sum Insured: {selectedPlan.sumInsuredLabel} · Premium:{" "}
                    {selectedPlan.premiumLabel} · Coverage:{" "}
                    {selectedPlan.coverageLabel}
                  </p>
                </div>
              </div>

              {/* read-only summary */}
              <div className="grid md:grid-cols-2 gap-4 text-sm text-[#390A5D]">
                <div className="space-y-2">
                  <p className="font-semibold">Personal Information</p>
                  <div className="rounded-lg border border-slate-200 bg-[#F5FFF8] px-3 py-2">
                    <div className="flex justify-between">
                      <span>Name</span>
                      <span className="font-medium">
                        {userDetails.fullName}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs mt-1">
                      <span>Email</span>
                      <span>{userDetails.email}</span>
                    </div>
                    <div className="flex justify-between text-xs mt-1">
                      <span>Mobile</span>
                      <span>+91 {userDetails.mobile}</span>
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-[#F5FFF8] px-3 py-2 mt-2 text-xs">
                    <div className="flex justify-between">
                      <span>City</span>
                      <span>{userDetails.city}</span>
                    </div>
                    <div className="flex justify-between mt-1">
                      <span>Age</span>
                      <span>{userDetails.age} yrs</span>
                    </div>
                    {Number(userDetails.age) < 21 && (
                      <p className="mt-1 rounded-md bg-amber-50 px-2 py-1 text-[11px] text-amber-700">
                        Note: Higher loan eligibility is generally available for applicants aged
                        21 years and above.
                      </p>
                    )}

                    <div className="flex justify-between mt-1">
                      <span>Members</span>
                      <span>{userDetails.members}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-semibold">Insurance Details</p>

                  <div className="rounded-lg border border-slate-200 bg-[#F5FFF8] px-4 py-3 text-xs space-y-2">

                    {/* BASIC DETAILS */}
                    <div className="flex justify-between">
                      <span>Type</span>
                      <span className="font-medium">
                        {insuranceTypeLabel[userDetails.insuranceType] || "-"}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Coverage</span>
                      <span className="font-medium">
                        {userDetails.coverageType === "family"
                          ? "Family Floater"
                          : "Individual"}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Sum Insured</span>
                      <span className="font-medium">
                        {userDetails.sumInsured
                          ? `₹ ${Number(userDetails.sumInsured).toLocaleString("en-IN")}`
                          : "-"}
                      </span>
                    </div>

                    <hr className="my-2 border-dashed border-slate-300" />

                    {/* RISK DETAILS */}
                    <div className="flex justify-between">
                      <span>Pre-existing Condition</span>
                      <span className="font-medium">
                        {userDetails.preExisting === "yes" ? "Yes" : "No"}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Smoker / Tobacco</span>
                      <span className="font-medium">
                        {userDetails.smoker === "yes" ? "Yes" : "No"}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Existing EMIs</span>
                      <span className="font-medium">
                        {userDetails.existingEmi
                          ? `₹ ${Number(userDetails.existingEmi).toLocaleString("en-IN")}`
                          : "None"}
                      </span>
                    </div>
                  </div>

                  {/* LOAN ADVISORY – SEPARATE CARD */}
                  <div className="mt-3 rounded-lg border border-[#d8efe6] bg-white px-4 py-3 text-[11px] text-[#390A5D]">
                    <p className="font-semibold text-[#10662A] mb-1">
                      Loan Advisory Insight
                    </p>
                    <p>
                      An insurer decides the premium and the cover. Insurance does not by itself change a lender’s loan decision.
                    </p>
                  </div>
                </div>


              </div>

              {/* consent + submit */}
              <div className="mt-4">
                <label className="flex items-start gap-2 text-xs text-[#390A5D]">
                  <input
                    type="checkbox"
                    className="mt-[3px] h-4 w-4 rounded border-slate-300 text-[#10662A] focus:ring-[#10662A]"
                    checked={confirmDetails}
                    onChange={(e) => setConfirmDetails(e.target.checked)}
                  />
                  <span>
                    I confirm that the above details are correct and authorize
                    Rupeedial / insurance partners to contact me for policy
                    issuance and explanation.
                  </span>
                </label>
              </div>

              <div className="flex flex-wrap justify-center md:justify-between gap-3 pt-3">
                <button
                  type="button"
                  className="inline-flex items-center rounded-lg border border-[#390A5D] bg-white px-4 py-2 text-sm font-semibold text-[#390A5D] hover:bg-[#F5FFF8]"
                  onClick={() => setStep(2)}
                >
                  ← Back to quotes
                </button>
                <button
                  type="button"
                  className="inline-flex items-center rounded-lg bg-[#10662A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm disabled:opacity-60"
                  onClick={handleSubmitApplication}
                  disabled={submittingApp || !confirmDetails}
                >
                  {submittingApp ? "Submitting..." : "Submit request →"}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && selectedPlan && (
            <div className="bg-white rounded-2xl shadow-md border border-[#d8efe6] p-4 md:p-6 space-y-6 text-center">
              <div className="flex flex-col items-center gap-3">
                <div className="h-16 w-16 rounded-full bg-[#F5FFF8] flex items-center justify-center border border-[#10662A]/40">
                  <span className="text-[#10662A] text-3xl">✓</span>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-[#10662A]">
                  Thank you! Your request is submitted.
                </h2>
                <p className="text-sm max-w-xl text-[#390A5D]">
                  Your insurance request has been submitted successfully for{" "}
                  <span className="font-semibold">{selectedPlan.name}</span>. Our
                  expert will contact you to explain the plan
                  and complete the documentation. The call time is not fixed.
                </p>
              </div>

              <div className="mx-auto max-w-md rounded-2xl border border-[#d8efe6] bg-[#F5FFF8] px-4 py-4 text-sm text-left text-[#390A5D]">
                <p className="font-semibold mb-2">Request Summary</p>
                <div className="space-y-1 text-xs md:text-sm">
                  <div className="flex justify-between">
                    <span>Reference ID</span>
                    <span className="font-medium">
  {referenceId || "Generating..."}
</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Plan</span>
                    <span className="font-medium">
                      {selectedPlan.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sum Insured</span>
                    <span className="font-medium">
                      {selectedPlan.sumInsuredLabel}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Yearly Premium</span>
                    <span className="font-medium">
                      {selectedPlan.premiumLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
  type="button"
  className="inline-flex items-center rounded-lg border border-[#10662A] bg-[#F5FFF8] px-5 py-2.5 text-sm font-semibold text-[#10662A]"
  onClick={downloadSlip}
>
  Download Slip
</button>
<button
  type="button"
  className="inline-flex items-center rounded-lg border border-[#390A5D] bg-white px-4 py-2 text-sm font-semibold text-[#390A5D]"
  onClick={resetWizard}
>
  Start new request
</button>

                <button
                  type="button"
                  className="inline-flex items-center rounded-lg bg-[#10662A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
                  onClick={() => {
                    window.location.href = "/";
                  }}
                >
                  Back to Home
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Info section: What is Insurance */}
      <section className="py-4 md:py-12 bg-[#ff]">
        <div className="max-w-5xl mx-auto px-4 text-[#390A5D]">
          <h2 className="text-center text-[22px] md:text-[24px] font-bold mb-4 text-[#10662A]">
            What is Insurance?
          </h2>
          <p className="text-sm md:text-[15px] leading-relaxed mb-4">
            Insurance is a contract, represented by a policy, in which an
            individual or entity receives financial protection or reimbursement
            against losses from an insurance company. The company pools clients’
            risks to make payments more affordable for the insured.
          </p>

          <h3 className="text-[18px] font-semibold mt-6 mb-3">
            Insurance Policy Components
          </h3>
          <p className="text-sm md:text-[15px] leading-relaxed mb-3">
            When choosing a policy, it is important to understand how insurance
            works. There are three components — premium, policy limit and
            deductible — that are crucial in most insurance policies.
          </p>

          <ul className="list-disc pl-5 space-y-2 text-sm md:text-[15px]">
            <li>
              <strong>Premium</strong> – The price of a policy, usually paid
              monthly, quarterly or yearly.
            </li>
            <li>
              <strong>Policy Limit</strong> – The maximum amount an insurer will
              pay for a covered loss under a policy.
            </li>
            <li>
              <strong>Deductible</strong> – The amount you pay out of pocket
              before the insurer starts covering the claim.
            </li>
          </ul>
        </div>
      </section>
      <section className=" bg-[#F5FFF8] py-8">
  <div className="max-w-5xl mx-auto px-4">

    <h2 className="text-xl font-bold text-[#10662A] text-center mb-6">
      Insurance – Frequently Asked Questions
    </h2>

    <div className="grid md:grid-cols-2 gap-4">

      <details className="bg-white border border-[#d8efe6] rounded-lg p-4">
        <summary className="cursor-pointer font-semibold text-[#390A5D]">
          What insurance plans does Rupeedial assist with?
        </summary>
        <p className="mt-2 text-sm text-[#390A5D]">
          Rupeedial currently assists with Health Insurance and Loan Protection
          (Term) Insurance plans.
        </p>
      </details>

      <details className="bg-white border border-[#d8efe6] rounded-lg p-4">
        <summary className="cursor-pointer font-semibold text-[#390A5D]">
          Is buying insurance through Rupeedial free?
        </summary>
        <p className="mt-2 text-sm text-[#390A5D]">
          RupeeDial does not charge a separate fee on this page for the enquiry. The insurer sets the premium.
        </p>
      </details>

      <details className="bg-white border border-[#d8efe6] rounded-lg p-4">
        <summary className="cursor-pointer font-semibold text-[#390A5D]">
          Does insurance affect my loan eligibility?
        </summary>
        <p className="mt-2 text-sm text-[#390A5D]">
          An insurer decides the cover. Having a policy does not by itself change a lender’s loan decision.
        </p>
      </details>

      <details className="bg-white border border-[#d8efe6] rounded-lg p-4">
        <summary className="cursor-pointer font-semibold text-[#390A5D]">
          Are premiums shown final?
        </summary>
        <p className="mt-2 text-sm text-[#390A5D]">
          No. Premiums shown are indicative. Final premium depends on insurer
          underwriting and medical assessment.
        </p>
      </details>

    </div>
    <p className="mt-6 text-center text-xs text-slate-600">
      RupeeDial is a facilitator. It is not an insurer, and it does not issue policies. Related pages:{" "}
      <a className="font-semibold text-[#10662A]" href="/personal-loan">Personal Loan</a>,{" "}
      <a className="font-semibold text-[#10662A]" href="/home-loan">Home Loan</a>,{" "}
      <a className="font-semibold text-[#10662A]" href="/expert">Talk to an Expert</a>.
    </p>
  </div>
</section>
    </main>
  );
};

export default InsurancePage;
