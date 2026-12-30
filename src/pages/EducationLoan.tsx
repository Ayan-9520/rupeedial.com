import React, { useState } from "react";
import { apiUrl } from "../config/api";
import { LoanQuickForm, type LoanQuickValues } from "../components/LoanQuickForm";
import { usePageMeta } from "../hooks/usePageMeta";
import { loanFigureNote } from "../components/loans/figureNotes";
import {
  GraduationCap,
  Globe,
  Wallet,
  ShieldCheck,
  Check,
} from "lucide-react";

/* ================= STYLES ================= */

const inputClass =
  "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0E8A4B]";
void inputClass;

const sectionTitle =
  "text-2xl md:text-3xl font-extrabold text-[#390A5D] text-center";

const sectionSub =
  "text-sm md:text-base text-slate-600 text-center max-w-3xl mx-auto";

/* ================= COMPONENT ================= */

const EducationLoanNew: React.FC = () => {
  usePageMeta(
    "Education Loan Online – Check Eligibility & Apply | RupeeDial",
    "Explore an education loan for studies in India or abroad. RupeeDial helps you apply. The lender decides the amount, rate and approval.",
    "/education-loan"
  );

  /* ✅ SUCCESS MESSAGE STATE */
  const [success, setSuccess] = useState<string | null>(null);
const [submitting, setSubmitting] = useState(false);
const [eduPart, setEduPart] = useState<1 | 2>(1);

  /* ✅ FORM STATE */
  const [form, setForm] = useState({
  studentName: "",
  mobile: "",
  email: "",
  course: "",
  studyLocation: "",
  loanAmount: "",
  city: "",
});


  /* ================= HANDLERS ================= */

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const clean = name === "mobile" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setForm((prev) => ({ ...prev, [name]: clean }));
  };

  const handleSubmit = async () => {
  if (submitting) return;

  if (
    !form.studentName ||
    !form.mobile ||
    !form.loanAmount ||
    !form.studyLocation
  ) {
    alert("Please fill all mandatory fields");
    return;
  }

  if (form.studentName.trim().length < 3) {
    alert("Please enter the student's full name");
    return;
  }

  if (!/^[6-9]\d{9}$/.test(form.mobile)) {
    alert("Please enter a valid 10-digit mobile number");
    return;
  }

  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    alert("Please enter a valid email address");
    return;
  }

  const loanAmt = Number(String(form.loanAmount).replace(/[^\d]/g, ""));
  if (!loanAmt || loanAmt <= 0) {
    alert("Please enter a valid loan amount");
    return;
  }

  setSubmitting(true);

  try {
    const res = await fetch(
      apiUrl("education-loan/apply"),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, studentName: form.studentName.trim(), email: form.email.trim(), loanAmount: String(loanAmt) }),
      }
    );

    const data = await res.json().catch(() => null);

    if (!res.ok || !data?.success) {
      throw new Error(data?.message || "Submission failed");
    }

    setSuccess(
      `Thank you! Reference ${data.referenceId}. Our education loan expert will contact you shortly.`
    );

    setForm({
      studentName: "",
      mobile: "",
      email: "",
      course: "",
      studyLocation: "",
      loanAmount: "",
      city: "",
    });

    setTimeout(() => setSuccess(null), 8000);
  } catch (err) {
    alert(err instanceof Error ? err.message : "Something went wrong. Please try again.");
  } finally {
    setSubmitting(false);
  }
};


  void eduPart;
  void setEduPart;
  void handleChange;
  void handleSubmit;

  return (
    <main className="bg-white">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-green-50 border-b">
  <div className="mx-auto flex max-w-6xl flex-col items-start gap-10 px-4 py-10 md:flex-row">

    {/* LEFT CONTENT */}
    <div className="min-w-0 flex-1">
      <span className="inline-block mb-4 bg-white text-[#0E8A4B] px-4 py-1 rounded-full text-xs font-semibold">
        Education loan
      </span>

      <h1 className="text-3xl md:text-5xl text-[#390A5D] font-extrabold leading-tight mb-5">
        Education Loan Online – Compare & Apply
      </h1>

      <p className="text-[#390A5D] mb-6 max-w-lg">
        Explore a student loan for studies in India or abroad. RupeeDial helps
        you apply. The lender decides the amount, rate and repayment.
      </p>
      <p className="mb-6 max-w-lg text-xs leading-relaxed text-slate-500">{loanFigureNote}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#390A5D]">
        {[
          "Amount set by the lender",
          "Moratorium depends on the lender",
          "India & Overseas studies",
          "Top banks & NBFCs",
        ].map((t) => (
          <div key={t} className="flex items-center gap-2">
            <Check className="w-4 h-4 text-[#0E8A4B]" />
            <span>{t}</span>
          </div>
        ))}
        {/* TRUST TEXT */}
        <ul className="mt-3 space-y-2 text-left text-xs text-slate-500">
          <li className="flex items-start gap-2">
            🔒 <span>A lender decides whether its credit check affects your score</span>
          </li>
          <li className="flex items-start gap-2">
            ⏱️ <span>A specialist calls after you apply. The time is not fixed.</span>
          </li>
          <li className="flex items-start gap-2 text-[11px] text-slate-400">
            📜{" "}
            <span>
              By submitting this form, you agree to be contacted by RupeeDial and its
              partner banks/NBFCs for loan assistance as per our privacy policy.
            </span>
          </li>
        </ul>
      </div>
    </div>

    <div className="h-fit w-full max-w-[440px] shrink-0 self-start md:w-[440px]">
      <LoanQuickForm
        eyebrow="Education loan"
        title="Apply for an education loan"
        extraLabel="Study location"
        extraOptions={[{ value: "India", label: "India" }, { value: "Abroad", label: "Abroad" }]}
        notice={success && success.startsWith("Could") ? success : ""}
        done={success && !success.startsWith("Could") ? success : ""}
        busy={submitting}
        onSubmit={async (values: LoanQuickValues) => {
          setSubmitting(true);
          setSuccess(null);
          try {
            const res = await fetch(apiUrl("education-loan/apply"), {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                studentName: values.fullName.trim(),
                mobile: values.mobile,
                email: values.email.trim(),
                course: values.purpose,
                studyLocation: values.extra,
                loanAmount: values.loanAmount,
                city: values.city.trim(),
              }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok || !data?.success) throw new Error(data?.message || "Submission failed");
            setSuccess(data.referenceId || "received");
          } catch (err) {
            setSuccess(err instanceof Error ? `Could not submit. ${err.message}` : "Could not submit");
          } finally {
            setSubmitting(false);
          }
        }}
      />
    </div>
  </div>
</section>


      {/* ================= HOW IT WORKS ================= */}
      <section className="py-6   bg-green-50">
        <h2 className={sectionTitle} >How RupeeDial Helps You</h2>
        <p className={sectionSub}>
          Simple, transparent & student-friendly education loan process
        </p>

        <div className="max-w-5xl mx-auto mt-10 grid md:grid-cols-3 gap-6 px-4">
          {[
            {
              icon: GraduationCap,
              title: "Apply Online",
              desc: "Share basic details & course information",
            },
            {
              icon: Globe,
              title: "Compare lenders",
              desc: "A specialist shares options from more than one lender",
            },
            {
              icon: Wallet,
              title: "Lender disburses",
              desc: "The lender decides when and where the funds are released",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border bg-white p-6 text-center hover:shadow-md transition"
            >
              <c.icon className="mx-auto mb-4 text-[#0E8A4B]" />
              <h3 className="font-semibold text-slate-900 mb-2">
                {c.title}
              </h3>
              <p className="text-sm text-slate-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WHY CHOOSE ================= */}
      <section className="py-6 bg-green-50">
    <h2 className={`${sectionTitle} text-[#0E8A4B]`}>
  Why Students Choose RupeeDial
</h2>


        <div className="max-w-4xl mx-auto mt-10 grid md:grid-cols-2 gap-6 px-4">
          {[
            "Personalised guidance from loan experts",
            "Rate and tenure come from the lender",
            "Collateral & non-collateral options",
            "Support till final disbursal",
          ].map((t) => (
            <div
              key={t}
              className="flex items-start gap-3 bg-white p-5 rounded-xl border"
            >
              <ShieldCheck className="text-[#0E8A4B] mt-1" />
              <p className="text-sm text-slate-700">{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-6 bg-gradient-to-r from-[#0E8A4B] to-[#0A5C38] text-center text-white">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4">
          Turn Your Education Dreams Into Reality
        </h2>
        <p className="text-white/90 mb-6">
          Get the right education loan with expert support at every step.
        </p>
        <a
          href="/expert"
          className="inline-block bg-white text-[#0E8A4B] px-8 py-3 rounded-xl font-semibold text-sm"
        >
          Talk to Education Loan Expert
        </a>
      </section>
      <section className=" bg-green-50 py-6">
  <div className="max-w-6xl mx-auto px-4">

    <h2 className="text-xl font-bold text-[#390A5D] text-center mb-4">
      Education Loan – FAQs
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-slate-700">
          What is an education loan?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          An education loan helps students finance higher studies in India or
          abroad, covering tuition fees and related expenses.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-slate-700">
          Can I get education loan without collateral?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          Some lenders offer an unsecured education loan up to their own limit. Others ask for collateral. The lender decides.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-slate-700">
          What is the maximum education loan amount?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          There is no single maximum on this page. The lender sets the amount from the course, the country and your profile.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-slate-700">
          When does education loan repayment start?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          Repayment and any moratorium follow the lender’s sanction letter.
        </p>
      </details>

    </div>
    <p className="mt-6 text-center text-xs text-slate-600">
      RupeeDial is a facilitator. It is not a bank or an NBFC, and it does not sanction education loans. Related pages:{" "}
      <a className="font-semibold text-[#0E8A4B]" href="/personal-loan">Personal Loan</a>,{" "}
      <a className="font-semibold text-[#0E8A4B]" href="/expert">Talk to an Expert</a>.
    </p>
  </div>
</section>

    </main>
  );
};

export default EducationLoanNew;

