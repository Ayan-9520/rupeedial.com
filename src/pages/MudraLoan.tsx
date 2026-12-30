import React, { useState } from "react";
import { LoanQuickForm, submitQuickLead, type LoanQuickValues } from "../components/LoanQuickForm";
import { LoanHeroCopy } from "../components/LoanHeroCopy";
import { loanFigureNote } from "../components/loans/figureNotes";
import { usePageMeta } from "../hooks/usePageMeta";

const Mudra: React.FC = () => {
  const [quickNote, setQuickNote] = useState("");
  const [quickDone, setQuickDone] = useState("");
  const [quickBusy, setQuickBusy] = useState(false);
  const openQuick = async (values: LoanQuickValues) => {
    setQuickNote("");
    setQuickBusy(true);
    try {
      const leadId = await submitQuickLead("mudra-loan/apply", {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        mobile: values.mobile,
        loanAmount: Number(values.loanAmount || 0),
        city: values.city.trim(),
        employmentType: values.employmentType,
        monthlyIncome: Number(values.income || 0),
        existingEmi: Number(values.existingEmi || 0),
        mudraCategory: values.extra,
        purpose: values.purpose || "Mudra loan",
      });
      setQuickDone(leadId);
    } catch (err) {
      setQuickNote(err instanceof Error ? err.message : "Could not submit");
    } finally {
      setQuickBusy(false);
    }
  };
  usePageMeta(
    "Mudra Loan Online – PMMY Shishu, Kishore & Tarun | RupeeDial",
    "Explore a Mudra loan under PMMY, including Shishu, Kishore, Tarun and Tarun Plus. RupeeDial helps you apply. The bank decides the category, the amount and the sanction.",
    "/mudra-loan"
  );

  return (
    <div className="bg-white">
      <section className="border-b border-slate-100 bg-[#F5FFF8]">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-8 md:flex-row md:gap-10 md:py-12">
          <div className="min-w-0 flex-1">
            <LoanHeroCopy
              badge="Mudra Loan"
              title="Mudra Loan under PMMY"
              description="PMMY is a bank loan for an income-generating micro enterprise. The category follows the amount the bank sanctions."
              points={[
                "Shishu: up to ₹50,000",
                "Kishore: above ₹50,000 and up to ₹5 lakh",
                "Tarun: above ₹5 lakh and up to ₹10 lakh",
                "Tarun Plus: above ₹10 lakh and up to ₹20 lakh, only after a repaid Tarun loan",
              ]}
              chips={["The bank sanctions the loan", "Category follows the sanctioned amount", "Call time is not fixed"]}
              notes={{
                credit: "The bank decides what it checks before sanction.",
                call: "A specialist calls after you apply. The time is not fixed.",
              }}
              context={loanFigureNote}
            />
          </div>
          <div className="w-full h-fit w-full max-w-[440px] shrink-0 self-start md:w-[440px]">
            <LoanQuickForm
              eyebrow="Mudra loan"
              title="Apply for a Mudra loan"
              extraLabel="Category"
              extraOptions={[{ value: "Shishu", label: "Shishu — up to ₹50,000" }, { value: "Kishore", label: "Kishore — up to ₹5 lakh" }, { value: "Tarun", label: "Tarun — up to ₹10 lakh" }, { value: "Tarun Plus", label: "Tarun Plus — after a repaid Tarun loan" }]}
              notice={quickNote}
              done={quickDone}
              busy={quickBusy}
              onSubmit={openQuick}
            />
          </div>
        </div>
      </section>

      {false && null}

      <section className="mt-12 flex justify-center px-4">
        <div className="w-full max-w-5xl rounded-2xl border border-[#d8efe6] bg-white p-5 shadow-md sm:p-8">
          <h2 className="mb-4 text-center text-xl font-bold text-[#10662A] sm:text-2xl">What Is Mudra Loan (PMMY)?</h2>
          <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-[#390A5D] sm:text-base">
            Mudra loans under Pradhan Mantri Mudra Yojana (PMMY) are bank loans for income-generating micro enterprises in manufacturing, trading or services. The Ministry of MSME handbook describes Shishu, Kishore, Tarun and Tarun Plus. The bank decides whether to sanction.
          </p>
          <h3 className="mb-4 mt-8 text-center text-lg font-semibold text-[#10662A]">Benefits of Mudra Loan</h3>
          <ul className="mx-auto max-w-3xl space-y-3 text-sm text-[#390A5D] sm:text-base">
            <li>Four PMMY categories. The ceiling is the scheme’s, not a sanction from RupeeDial</li>
            <li>For a micro enterprise that earns income, not for a personal expense</li>
            <li>The bank sets the rate, the security and the approval</li>
            <li>RupeeDial only helps you send the enquiry</li>
          </ul>
          <h3 className="mb-4 mt-8 text-center text-lg font-semibold text-[#10662A]">How an enquiry moves</h3>
          <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-[#390A5D]">You share the category you want to explore. A specialist collects the papers the bank asks for. The bank then sanctions, asks for more papers, or declines. RupeeDial does not issue the sanction.</p>
          <h3 className="mb-4 mt-8 text-center text-lg font-semibold text-[#10662A]">Documents the expert will ask for</h3>
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-3 text-sm text-[#390A5D] sm:grid-cols-2 sm:text-base">
            <div>PAN and Aadhaar</div>
            <div>Udyam / GST / business proof</div>
            <div>Last 6–12 months bank statement</div>
            <div>ITR, if you file one</div>
          </div>
  </div>
</section>

<section className="mt-10 bg-[#F5FFF8] py-8">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-6 text-center text-xl font-bold text-[#10662A]">Mudra Loan FAQs</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <details className="rounded-lg border border-[#d8efe6] bg-white p-3">
              <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">What is Mudra Loan under PMMY?</summary>
              <p className="mt-1 text-xs text-[#390A5D]">A bank loan under Pradhan Mantri Mudra Yojana for a micro enterprise. RupeeDial does not sanction it.</p>
      </details>
            <details className="rounded-lg border border-[#d8efe6] bg-white p-3">
              <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">What are Shishu, Kishore, Tarun and Tarun Plus?</summary>
              <p className="mt-1 text-xs text-[#390A5D]">Shishu is up to ₹50,000. Kishore is above that and up to ₹5 lakh. Tarun is above ₹5 lakh and up to ₹10 lakh. Tarun Plus is above ₹10 lakh and up to ₹20 lakh, and the ministry handbook says it is for someone who has repaid an earlier Tarun loan.</p>
      </details>
            <details className="rounded-lg border border-[#d8efe6] bg-white p-3">
              <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">Who can apply?</summary>
              <p className="mt-1 text-xs text-[#390A5D]">The ministry handbook says an individual, including a woman, a proprietor, a partnership, a company or another entity, can ask for a PMMY loan up to ₹20 lakh. The bank still decides.</p>
      </details>
            <details className="rounded-lg border border-[#d8efe6] bg-white p-3">
              <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">Does this page guarantee a collateral-free sanction?</summary>
              <p className="mt-1 text-xs text-[#390A5D]">No. PMMY cover is described under CGFMU in the ministry handbook. Whether a file is sanctioned, and on what security, is the bank’s decision.</p>
      </details>
    </div>
    <p className="mt-6 text-center text-xs text-slate-600">
      RupeeDial is a facilitator. It is not a bank and it does not sanction Mudra loans. Related pages:{" "}
      <a className="font-semibold text-[#10662A]" href="/msme-loan">MSME Loan</a>,{" "}
      <a className="font-semibold text-[#10662A]" href="/pmegp-loan">PMEGP Loan</a>,{" "}
      <a className="font-semibold text-[#10662A]" href="/cgtmse-loan">CGTMSE Loan</a>.
    </p>
  </div>
</section>
    </div>
  );
};

export default Mudra;
