import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";

import products from "../../assets/images/products.png";
import check from "../../assets/images/check.png";
import udyam from "../../assets/images/udhyam-2.png";
import disbursal from "../../assets/images/disbursal.png";
import sbi from "../../assets/images/sbi.png";
import axis from "../../assets/images/axis.png";
import psb from "../../assets/images/psb.jpg";
import union from "../../assets/images/union.png";
import baroda from "../../assets/images/bob.png";
import canera from "../../assets/images/canara.png";
import indian from "../../assets/images/indian-bank.png";
import hdfc from "../../assets/images/hdfc.png";
import yes from "../../assets/images/yes.png";
import icici from "../../assets/images/icici.png";

const partnerLogos = [
  { src: sbi, alt: "SBI" },
  { src: axis, alt: "Axis Bank" },
  { src: psb, alt: "Punjab & Sind Bank" },
  { src: union, alt: "Union Bank of India" },
  { src: baroda, alt: "Bank of Baroda" },
  { src: indian, alt: "Indian Bank" },
  { src: canera, alt: "Canara Bank" },
  { src: hdfc, alt: "HDFC Bank" },
  { src: yes, alt: "Yes Bank" },
  { src: icici, alt: "ICICI Bank" },
];

const productOptions = [
  { label: "MSME Loan" },
  { label: "Mudra Loan" },
  { label: "Business Loan" },
  { label: "Working Capital Loan" },
  { label: "Startup Business Loan" },
  { label: "Home Loan" },
  { label: "Loan Against Property" },
  { label: "Personal Loan" },
  { label: "Auto Loan" },
  { label: "Education Loan" },
  { label: "Machinery Loan" },
  { label: "CGTMSE Loan" },
  { label: "PMEGP Loan" },
  { label: "Credit Card" },
  { label: "Insurance" },
];

const cardBase =
  "group relative flex flex-col items-center rounded-2xl border bg-white px-5 pb-6 pt-8 text-center transition duration-300";

const StepBadge = ({ n, active }: { n: number; active: boolean }) => (
  <span
    className={`absolute -top-4 left-1/2 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full text-sm font-bold shadow-md ring-4 ring-[#f3faf5] transition ${
      active ? "bg-[#10662A] text-white" : "bg-white text-[#10662A] border border-[#10662A]/25"
    }`}
  >
    {n}
  </span>
);

const StepIcon = ({ src, alt, active }: { src: string; alt: string; active: boolean }) => (
  <div
    className={`grid h-20 w-20 place-items-center rounded-2xl transition duration-300 group-hover:scale-105 ${
      active ? "bg-gradient-to-br from-[#E8F7EC] to-[#d3efdb]" : "bg-gray-50"
    }`}
  >
    <img src={src} alt={alt} loading="lazy" className={`h-12 w-auto object-contain ${active ? "" : "opacity-70 grayscale-[30%]"}`} />
  </div>
);

const HowItWorksSection = () => {
  const navigate = useNavigate();

  const [selectedProduct, setSelectedProduct] = useState<string>("");

  const goToEligibility = () => {
    if (!selectedProduct) return;
    navigate("/check-eligibility", {
      state: { product: selectedProduct },
    });
  };

  const ready = !!selectedProduct;

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#f3faf5] via-white to-[#f3faf5] py-16 md:py-20">
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#10662A]/[0.06] blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-[#390A5D]/[0.04] blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10662A]/15 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10662A] shadow-sm">
            <Sparkles className="h-3 w-3" /> 4 simple steps
          </span>
          <h2 className="mt-4 text-[28px] font-bold tracking-tight text-[#10662A] sm:text-[34px]">
            How RupeeDial Works
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#5c4d72] sm:text-[15px]">
            Check loan eligibility across multiple banks in minutes
          </p>
        </div>

        <div className="relative mt-14">
          <div
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-0 hidden h-[2px] bg-[repeating-linear-gradient(90deg,#10662A33_0_8px,transparent_8px_16px)] lg:block"
            aria-hidden
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
            {/* STEP 1 */}
            <div
              className={`${cardBase} border-[#10662A]/30 shadow-[0_14px_36px_rgba(16,102,42,0.12)] hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(16,102,42,0.18)]`}
            >
              <StepBadge n={1} active />
              <StepIcon src={products} alt="Choose loan product on RupeeDial platform" active />
              <h3 className="mt-4 text-base font-bold text-gray-900">Choose Product</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c4d72]">
                Select the loan or credit product that suits your needs.
              </p>
              <div className="relative mt-4 w-full max-w-[220px]">
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="h-11 w-full appearance-none rounded-xl border border-[#10662A]/40 bg-[#f9fcfa] pl-4 pr-9 text-sm font-medium text-gray-900 transition focus:border-[#10662A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#10662A]/10"
                >
                  <option value="" disabled>
                    Select loan product
                  </option>
                  {productOptions.map((p) => (
                    <option key={p.label} value={p.label}>
                      {p.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#10662A]" />
              </div>
            </div>

            {/* STEP 2 */}
            <div
              className={`${cardBase} ${
                ready
                  ? "border-[#10662A]/30 shadow-[0_14px_36px_rgba(16,102,42,0.12)] hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(16,102,42,0.18)]"
                  : "border-[#e2efe6] shadow-[0_8px_24px_rgba(16,102,42,0.05)]"
              }`}
            >
              <StepBadge n={2} active={ready} />
              <StepIcon src={check} alt="Check loan eligibility" active={ready} />
              <h3 className="mt-4 text-base font-bold text-gray-900">Check Eligibility</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c4d72]">
                {ready ? (
                  <>
                    Instant eligibility for <span className="font-semibold text-[#10662A]">{selectedProduct}</span> across banks & NBFCs
                  </>
                ) : (
                  "Select a product in step 1 to compare offers instantly."
                )}
              </p>
              <button
                type="button"
                onClick={goToEligibility}
                disabled={!ready}
                className="mt-4 inline-flex h-11 items-center gap-2 rounded-xl bg-[#10662A] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(16,102,42,0.25)] transition hover:bg-[#0c5222] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none"
              >
                Check Now <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* STEP 3 */}
            <div className={`${cardBase} border-[#e2efe6] shadow-[0_8px_24px_rgba(16,102,42,0.05)] hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(16,102,42,0.1)]`}>
              <StepBadge n={3} active={false} />
              <StepIcon src={udyam} alt="Upload documents" active={false} />
              <h3 className="mt-4 text-base font-bold text-gray-900">Upload Documents</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c4d72]">
                Share KYC & income proofs securely — our expert guides you.
              </p>
            </div>

            {/* STEP 4 */}
            <div className={`${cardBase} border-[#e2efe6] shadow-[0_8px_24px_rgba(16,102,42,0.05)] hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(16,102,42,0.1)]`}>
              <StepBadge n={4} active={false} />
              <StepIcon src={disbursal} alt="Loan disbursal" active={false} />
              <h3 className="mt-4 text-base font-bold text-gray-900">Get Disbursal</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c4d72]">
                Final approval from the bank and money in your account.
              </p>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-12 max-w-3xl text-center text-[13px] leading-relaxed text-[#5c4d72]">
          RupeeDial is an online loan comparison platform that helps users check eligibility for MSME loans, personal loans,
          home loans, LAP and Mudra loans across multiple banks and NBFCs in India.
        </p>
      </div>

      <div className="relative mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-[#e2efe6] bg-white py-5 shadow-[0_10px_30px_rgba(16,102,42,0.06)]">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" aria-hidden />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" aria-hidden />
          <div className="flex w-max animate-marquee items-center gap-12 px-4">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-12">
                <p className="whitespace-nowrap text-base font-bold text-[#10662A] md:text-lg">
                  Trusted by 50+ Bank & NBFC Partners
                </p>
                {partnerLogos.map((logo) => (
                  <img
                    key={`${dup}-${logo.alt}`}
                    src={logo.src}
                    alt={dup ? "" : logo.alt}
                    loading="lazy"
                    className="h-9 shrink-0 object-contain opacity-80 grayscale-[20%] transition hover:opacity-100 hover:grayscale-0 md:h-10"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
