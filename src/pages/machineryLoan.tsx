import React, { useState } from "react";
import { apiUrl } from "../config/api";
import { usePageMeta } from "../hooks/usePageMeta";
import { loanFigureNote } from "../components/loans/figureNotes";
import { LoanQuickForm, type LoanQuickValues } from "../components/LoanQuickForm";
import {
  CheckCircle,
  Factory,
  Settings,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";



/* ================= TYPES ================= */

interface EnquiryForm {
  companyName: string;
  fullName: string;
  email: string;
  mobile: string;
  machineryType: string;
  loanAmount: string;
  city: string;
}

/* ================= STYLES ================= */
const inputClass =
  "w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#10662A]";


const sectionTitle =
  "text-2xl md:text-3xl font-extrabold text-[#10662A] mb-3 text-center";

const sectionSub =
  "text-sm md:text-base text-[#390A5D] max-w-4xl mx-auto text-center";

/* ================= COMPONENT ================= */

const MachineryLoan: React.FC = () => {
  usePageMeta(
    "Machinery Loan Online – Check Eligibility & Apply | RupeeDial",
    "Explore equipment financing and plant and machinery finance for a new or used machine. RupeeDial helps you apply. The lender decides the offer.",
    "/machinery-loan"
  );

const [successMsg, setSuccessMsg] = useState<string | null>(null);
const [submitting, setSubmitting] = useState(false);


  const [form, setForm] = useState<EnquiryForm>({
    companyName: "",
    fullName: "",
    email: "",
    mobile: "",
    machineryType: "",
    loanAmount: "",
    city: "",
  });
  // ================= EMI CALCULATOR STATE =================
  const [emiInput, setEmiInput] = useState({
    loanAmount: 1000000,
    rate: 10,
    tenure: 60,
  });

  const calculateEmi = () => {
    const rate = Math.min(30, Math.max(8, emiInput.rate || 0));
    const r = rate / 12 / 100;
    const n = Math.min(84, Math.max(1, Math.round(emiInput.tenure || 0)));
    if (!emiInput.loanAmount || emiInput.loanAmount <= 0) return 0;
    const emi =
      (emiInput.loanAmount * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  };
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const clean = name === "mobile" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setForm((prev) => ({ ...prev, [name]: clean }));
  };

   const handleSubmit = async () => {
  // 🔒 double submit block
  if (submitting) return;

  // 🔴 basic validation
  if (!form.fullName || !form.mobile || !form.loanAmount) {
    alert("Please fill all mandatory fields");
    return;
  }

  if (form.fullName.trim().length < 3) {
    alert("Please enter your full name");
    return;
  }

  // 📱 mobile validation
  if (!/^[6-9]\d{9}$/.test(form.mobile)) {
    alert("Please enter a valid 10-digit mobile number");
    return;
  }

  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    alert("Please enter a valid email address");
    return;
  }

  // 💰 loan amount validation
  const loanAmt = Number(String(form.loanAmount).replace(/[^\d]/g, ""));
  if (!loanAmt || loanAmt <= 0) {
    alert("Please enter a valid loan amount");
    return;
  }

  setSubmitting(true); // ✅ yahin lagta hai

  try {
    const res = await fetch(
      apiUrl("machinery-loan/apply"),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, fullName: form.fullName.trim(), email: form.email.trim(), loanAmount: String(loanAmt) }),
      }
    );

    const data = await res.json().catch(() => null);

    if (!res.ok || !data?.success) {
      throw new Error(data?.message || "Submission failed");
    }

    // ✅ success
    setSuccessMsg(
      `Thank you! Reference ${data.referenceId}. Our machinery loan expert will contact you shortly.`
    );

    setForm({
      companyName: "",
      fullName: "",
      email: "",
      mobile: "",
      machineryType: "",
      loanAmount: "",
      city: "",
    });

    setTimeout(() => {
      setSuccessMsg(null);
    }, 8000);
  } catch (err) {
    if (err instanceof Error) {
      alert(err.message);
    } else {
      alert("Something went wrong");
    }
  } finally {
    setSubmitting(false); // ✅ yahin aata hai
  }
};


  void handleChange;
  void handleSubmit;

  return (
    <main className="bg-green-50">

      {/* ================= HERO + FORM ================= */}
     <section className="bg-[#F5FFF8] border-b border-slate-100">
  <div className="mx-auto flex max-w-6xl flex-col items-start gap-10 px-4 py-10 md:flex-row">

    {/* ================= LEFT CONTENT ================= */}
    <div className="min-w-0 flex-1">

      {/* Small badge */}
      <span className="inline-block mb-4 bg-green-100 text-[#10662A] px-4 py-1 rounded-full text-sm font-semibold">
        Equipment financing
      </span>

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#390A5D] mb-4 leading-tight">
        Machinery Loan for Plant and Equipment
      </h1>

      <p className="text-[#390A5D] mb-6 leading-relaxed max-w-lg">
        A machinery loan finances plant and equipment. It is not working-capital
        money for stock. The lender decides the rate, the tenure and the approval.
      </p>
      <p className="mb-6 max-w-lg text-xs leading-relaxed text-slate-500">{loanFigureNote}</p>

      <ul className="space-y-3 text-sm text-[#390A5D] max-w-lg">
        {[
          "Loans for new & used machinery",
          "Ideal for MSMEs, manufacturers & traders",
          "Rate and tenure come from the lender",
          "Funding from leading banks & NBFCs",
        ].map((t) => (
          <li key={t} className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-[#10662A] mt-0.5 flex-shrink-0" />
            <span>{t}</span>
          </li>
        ))}
      </ul>

      {/* Trust line */}
      <div className="mt-6 flex items-center gap-4 text-xs text-slate-500">
        <span>✔ The lender lists any fee</span>
        <span>✔ The lender decides any credit check</span>
        <span>✔ Approval time is not fixed</span>
      </div>
      <ul className="mt-4 space-y-2 text-left text-xs text-slate-500">

  <li className="flex items-start gap-2">
    🔒 <span>A lender decides whether its credit check affects your score</span>
  </li>

  <li className="flex items-start gap-2">
    ⏱️ <span>A specialist calls after you apply. The time is not fixed.</span>
  </li>

  <li className="flex items-start gap-2 text-[11px] text-slate-400 leading-relaxed">
    📜{" "}
    <span>
      By submitting this form, you agree to be contacted by RupeeDial and its
      partner banks/NBFCs for loan assistance as per our privacy policy.
    </span>
  </li>

</ul>


    </div>

    <div className="h-fit w-full max-w-[440px] shrink-0 self-start md:w-[440px]">
      <LoanQuickForm
        eyebrow="Machinery loan"
        title="Apply for a machinery loan"
        extraLabel="Machinery"
        extraOptions={[{ value: "New", label: "New machinery" }, { value: "Used", label: "Used machinery" }]}
        notice={successMsg && successMsg.startsWith("Could") ? successMsg : ""}
        done={successMsg && !successMsg.startsWith("Could") ? successMsg : ""}
        busy={submitting}
        onSubmit={async (values: LoanQuickValues) => {
          setSubmitting(true);
          setSuccessMsg(null);
          try {
            const res = await fetch(apiUrl("machinery-loan/apply"), {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                fullName: values.fullName.trim(),
                mobile: values.mobile,
                email: values.email.trim(),
                city: values.city.trim(),
                loanAmount: values.loanAmount,
                machineryType: values.extra,
                companyName: "",
              }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok || !data?.success) throw new Error(data?.message || "Submission failed");
            setSuccessMsg(data.referenceId || "received");
          } catch (err) {
            setSuccessMsg(err instanceof Error ? `Could not submit. ${err.message}` : "Could not submit");
          } finally {
            setSubmitting(false);
          }
        }}
      />
    </div>
  </div>
</section>

      {/* ================= EMI CALCULATOR ================= */}
<section className="py-4 bg-[#F5FFF8] border-t border-slate-200">

  <h2 className={sectionTitle}>Machinery Loan EMI Calculator</h2>
  <p className={sectionSub}>
    The rate already filled in is an illustration so you can see an EMI. It is not a machinery-loan quote.
  </p>

  <div className="max-w-4xl mx-auto mt-8 grid md:grid-cols-3 gap-6 px-4">

  {/* Loan Amount */}
  <div>
    <label className="block mb-1 text-sm font-semibold text-[#390A5D]">
      Loan Amount (₹)
    </label>
    <input
      type="number"
      className={inputClass}
      value={emiInput.loanAmount}
      onChange={(e) =>
        setEmiInput({ ...emiInput, loanAmount: Number(e.target.value) })
      }
      placeholder="e.g. 10,00,000"
    />
  </div>

  {/* Interest Rate */}
  <div>
    <label className="block mb-1 text-sm font-semibold text-[#390A5D]">
      Illustrative rate (% p.a.)
    </label>
    <div className="relative">
  <input
    type="number"
    min={8}
    max={30}
    step={0.1}
    className={`${inputClass} pr-10`}
    value={emiInput.rate}
    onChange={(e) =>
      setEmiInput({ ...emiInput, rate: Number(e.target.value) })
    }
    onBlur={() =>
      setEmiInput((prev) => ({
        ...prev,
        rate: Math.min(30, Math.max(8, prev.rate || 8)),
      }))
    }
    placeholder="e.g. 10.5"
  />

  {/* % SIGN */}
  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
    %
  </span>
</div>

  </div>

  {/* Tenure */}
  <div>
    <label className="block mb-1 text-sm font-semibold text-[#390A5D]">
      Tenure (Months)
    </label>
    <input
  type="number"
  min={12}
  max={84}
  step={1}
  className={inputClass}
  value={emiInput.tenure}
  onChange={(e) =>
    setEmiInput({ ...emiInput, tenure: Number(e.target.value) })
  }
  onBlur={() =>
    setEmiInput((prev) => ({
      ...prev,
      tenure: Math.min(84, Math.max(12, Math.round(prev.tenure || 12))),
    }))
  }
  placeholder="e.g. 60"
/>

  </div>

</div>


  <div className="text-center mt-6">
    <div className="inline-block bg-white border-2 border-[#10662A] rounded-2xl px-8 py-5 shadow-md">

      <p className="text-sm text-[#390A5D]">Estimated Monthly EMI</p>

    <p className="text-sm text-slate-500 mb-1">
  Per month for {Math.min(84, Math.max(1, Math.round(emiInput.tenure || 0)))} months
</p>

<p className="text-2xl font-extrabold text-[#10662A]">
  ₹ {calculateEmi().toLocaleString("en-IN")}
</p>

    </div>
  </div>
  <div className="mt-6 text-center">
  <p className="text-xs text-slate-500">
    This rate is an assumption for the calculator. The lender sets the rate, the fee and the approval.
  </p>
</div>

</section>

      {/* ================= WHAT IS MACHINERY LOAN ================= */}
      <section className="py-6">
        <h2 className={sectionTitle}>What is a Machinery Loan?</h2>
        <p className={sectionSub}>
          Plant and machinery finance is a loan to buy or upgrade equipment. The machine, the invoice and your business papers are what a lender usually reviews.
        </p>

        <div className="max-w-5xl mx-auto mt-8 grid md:grid-cols-3 gap-6 px-4">
          <div className="border bg-white rounded-xl p-6 text-center shadow-sm">
            <Factory className="mx-auto mb-3 text-[#10662A]" />
            <h3 className="font-semibold  text-[#390A5D] mb-2">Business Growth</h3>
            <p className="text-sm text-slate-600">
              Expand capacity without impacting working capital.
            </p>
          </div>

          <div className="border bg-white rounded-xl p-6 text-center shadow-sm">
            <Settings className="mx-auto mb-3 text-[#10662A]" />
            <h3 className="font-semibold text-[#390A5D] mb-2">
              Technology Upgrade
            </h3>
            <p className="text-sm text-slate-600">
              Invest in modern & efficient machinery.
            </p>
          </div>

          <div className="border  bg-white rounded-xl p-6 text-center shadow-sm">
            <TrendingUp className="mx-auto mb-3 text-[#10662A]" />
            <h3 className="font-semibold text-[#390A5D] mb-2">
              Higher Productivity
            </h3>
            <p className="text-sm text-slate-600">
              Improve output quality & profitability.
            </p>
          </div>
        </div>
      </section>

      {/* ================= ELIGIBILITY ================= */}
      <section className="bg-[#F5FFF8] py-6">
        <h2 className={sectionTitle}>Machinery Loan Eligibility</h2>

        <div className="max-w-4xl mx-auto mt-8 grid md:grid-cols-2 gap-6 px-4">
          {[
            "A business that needs a specific machine. The lender sets any vintage rule",
            "Stable turnover & income profile",
            "Valid GST registration (where applicable)",
            "Acceptable credit & repayment history",
            "Machinery quotation or invoice available",
          ].map((e) => (
            <div
              key={e}
              className="flex items-start gap-3 border rounded-lg p-4 bg-white shadow-sm"
            >
              <ShieldCheck className="text-[#10662A] w-5 h-5 mt-1" />
              <p className="text-sm text-[#390A5D]">{e}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= DOCUMENTS ================= */}
      <section className="py-6">
        <h2 className={sectionTitle}>Documents Required</h2>

        <div className="max-w-4xl mx-auto mt-8 grid md:grid-cols-2 gap-6 px-4 text-sm text-[#390A5D]">
          <ul className="space-y-2 list-disc pl-5">
            <li>KYC of applicant & business</li>
            <li>PAN & Aadhaar</li>
            <li>GST registration certificate</li>
            <li>Business address proof</li>
          </ul>
          <ul className="space-y-2 list-disc pl-5">
            <li>Last 6–12 months bank statements</li>
            <li>ITR / financials (2–3 years)</li>
            <li>Machinery quotation / invoice</li>
            <li>Existing loan details (if any)</li>
          </ul>
        </div>
      </section>

<section className="py-6 bg-green-50">
  <h2 className={sectionTitle}>Why Businesses Choose Rupeedial</h2>

  <div className="max-w-5xl  mx-auto mt-8 grid md:grid-cols-3 gap-6 px-4 text-sm text-[#390A5D]">
    <div className="border  bg-white rounded-xl p-6 shadow-sm">
      ✓ Multiple banks & NBFCs comparison
    </div>
    <div className="border bg-white rounded-xl p-6 shadow-sm">
      ✓ Dedicated relationship manager
    </div>
    <div className="border bg-white rounded-xl p-6 shadow-sm">
      ✓ The lender’s offer is the pricing. RupeeDial does not sanction the loan
    </div>
  </div>
</section>

      {/* ================= CTA ================= */}
      <section className="py-6 border-t text-center">
        <h2 className="text-2xl font-bold text-[#10662A] mb-3">
          Upgrade Your Machinery. Grow Your Business.
        </h2>
        <p className="text-sm text-[#390A5D] mb-5">
          A specialist can help with the equipment invoice and the lender’s checklist.
        </p>
        <a
          href="/expert"
          className="inline-block bg-[#10662A] text-white px-6 py-3 rounded-lg text-sm font-semibold"
        >
          Talk to Machinery Loan Expert
        </a>
      </section>
      <section className="mt-10 bg-[#F5FFF8] py-6">
  <div className="max-w-6xl mx-auto px-4">

    <h2 className="text-xl font-bold text-[#10662A] text-center mb-4">
      Machinery Loan – FAQs
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          What is a machinery loan?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          A machinery loan helps businesses purchase new or used machinery for
          manufacturing, construction and industrial operations.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          Can I get loan for used machinery?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          Yes, banks and NBFCs finance used machinery depending on age, condition
          and business financials.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          How much loan can I get on machinery?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          The share of the machine’s price is set by the lender. This page does not state a percentage.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          What is the tenure of machinery loan?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          Tenure is on the lender’s sanction and can differ by machine.
        </p>
      </details>

    </div>
    <p className="mt-6 text-center text-xs text-slate-600">
      RupeeDial is a facilitator. It is not a bank or an NBFC, and it does not sanction machinery loans. Related pages:{" "}
      <a className="font-semibold text-[#10662A]" href="/msme-loan">MSME Loan</a>,{" "}
      <a className="font-semibold text-[#10662A]" href="/business-loan">Business Loan</a>,{" "}
      <a className="font-semibold text-[#10662A]" href="/working-capital-loan">Working Capital Loan</a>.
    </p>
  </div>
</section>

    </main>
  );
};

export default MachineryLoan;
