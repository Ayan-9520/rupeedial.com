import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Layers } from "lucide-react";

// images same hi rahengi
import msmeLoan from "../../assets/images/msme-loan.png";
import mudraLoan from "../../assets/images/mudra-loan.png";
import homeLoan from "../../assets/images/home-loan.png";
import lap from "../../assets/images/lap.png";
import personalLoan from "../../assets/images/personal-loan.png";
import autoLoan from "../../assets/images/auto-loan.png";
import machinery from "../../assets/images/Machinery-loan.png";
import creditcards from "../../assets/images/creditcard.png";
import educationloan from "../../assets/images/education-loan.png";

const loanProducts = [
  { title: "MSME Business Loan up to ₹5 Crore", img: msmeLoan, points: ["working capital support","business expansion & machinery","gst / itr / bank statement"], link: "/msme-loan" },
  { title: "Business Loan up to ₹5 Crore", img: msmeLoan, points: ["unsecured & secured options","quick processing","flexible tenure"], link: "/business-loan" },
  { title: "Mudra loan upto ₹10 lac", img: mudraLoan, points: ["shishu / kishore / tarun loan","gst / trade income","bank statement 6 months"], link: "/mudra-loan" },
  { title: "Home loan upto ₹25 cr.", img: homeLoan, points: ["income / return details","bank statement 6 months","property I.D documents"], link: "/home-loan" },
  { title: "LAP loan upto ₹10 cr.", img: lap, points: ["residential / commercial property","itr & financials","bank statement 6–12 months"], link: "/lap-loan" },
  { title: "Personal loan upto ₹1 cr.", img: personalLoan, points: ["income / return details","bank statement 6 months","personal & address proof"], link: "/personal-loan" },
  { title: "Auto loan upto ₹5 cr.", img: autoLoan, points: ["income / return details","bank statement 6 months","vehicle & I.D documents"], link: "/auto-loan" },
  { title: "Education loan upto ₹1.5 cr.", img: educationloan, points: ["india & abroad studies","moratorium available","co-applicant required"], link: "/education-loan" },
  { title: "Machinery loan upto ₹3 cr.", img: machinery, points: ["new / used machinery","business expansion","easy EMI options"], link: "/machinery-loan" },
  { title: "Credit Card", img: creditcards, points: ["lifetime free cards","instant approval","reward benefits"], link: "/credit-cards" },
];

const splitTitle = (title: string) => {
  const m = title.match(/^(.*?)\s*(up\s?to\s*₹.*)$/i);
  const name = (m ? m[1] : title).replace(/\b[a-z]/g, (c) => c.toUpperCase());
  const amount = m ? m[2].replace(/^up\s?to/i, "Up to").replace(/\s*cr\.?$/i, " Cr").replace(/\s*lac$/i, " Lakh") : "";
  return { name, amount };
};

const LoanProductsSlider = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = loanProducts.length;

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setCurrent((p) => (p + 1) % total);
    }, 3500);
    return () => clearInterval(interval);
  }, [total, paused]);

  // 🔥 SCROLL (ALL DEVICES)
  useEffect(() => {
    if (!sliderRef.current) return;

    const container = sliderRef.current;
    const card = container.querySelector<HTMLDivElement>("[data-card]");
    if (!card) return;

    const gap = 20;
    const cardWidth = card.offsetWidth + gap;

    container.scrollTo({
      left: current * cardWidth,
      behavior: "smooth",
    });
  }, [current]);

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#f3faf5] to-white py-16 md:py-20">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#10662A]/[0.06] blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10662A]/15 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10662A] shadow-sm">
            <Layers className="h-3 w-3" /> Our products
          </span>
          <h2 className="mt-4 text-[28px] font-bold tracking-tight text-[#10662A] sm:text-[34px]">
            Loan Products Offered by RupeeDial
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5c4d72] sm:text-[15px]">
            MSME & business loans, Mudra, personal, home, LAP, education, machinery loans and credit cards — through
            trusted bank & NBFC partners.
          </p>
        </div>

        <div
          className="relative mt-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div ref={sliderRef} className="flex gap-5 overflow-x-hidden scroll-smooth px-1 pb-6 pt-2">
            {loanProducts.map((loan) => {
              const { name, amount } = splitTitle(loan.title);
              return (
                <div key={loan.title} data-card className="w-[88vw] flex-shrink-0 sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)]">
                  <div className="group relative flex h-full min-h-[250px] flex-col overflow-hidden rounded-2xl border border-[#e2efe6] bg-white p-6 shadow-[0_10px_30px_rgba(16,102,42,0.07)] transition duration-300 hover:-translate-y-1.5 hover:border-[#10662A]/30 hover:shadow-[0_18px_40px_rgba(16,102,42,0.14)]">
                    <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-[#E8F7EC] to-[#d3efdb] transition duration-500 group-hover:scale-110" aria-hidden />

                    <div className="relative flex flex-1 gap-3">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[17px] font-bold leading-snug text-gray-900">{name}</h3>
                        {amount && (
                          <span className="mt-2 inline-flex rounded-full bg-[#10662A]/10 px-2.5 py-1 text-xs font-bold text-[#10662A]">
                            {amount}
                          </span>
                        )}
                        <ul className="mt-4 space-y-2">
                          {loan.points.map((p) => (
                            <li key={p} className="flex items-start gap-2 text-[13px] text-[#5c4d72]">
                              <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#10662A]/10">
                                <Check className="h-2.5 w-2.5 text-[#10662A]" strokeWidth={3} />
                              </span>
                              <span className="first-letter:uppercase">{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex w-[110px] shrink-0 items-center justify-center">
                        <img
                          src={loan.img}
                          alt={loan.title}
                          loading="lazy"
                          className="max-h-[110px] max-w-[110px] object-contain drop-shadow-[0_10px_14px_rgba(16,102,42,0.15)] transition duration-300 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    <div className="relative mt-5 flex gap-2 border-t border-[#eef5f0] pt-4">
                      <Link
                        to={loan.link}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#10662A] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(16,102,42,0.25)] transition hover:bg-[#0c5222]"
                      >
                        Apply Now <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to={loan.link}
                        className="inline-flex items-center rounded-xl border border-[#10662A]/30 px-4 py-2 text-[13px] font-semibold text-[#10662A] transition hover:border-[#10662A] hover:bg-[#E8F7EC]"
                      >
                        More Details
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Previous product"
            onClick={() => setCurrent((p) => (p - 1 + total) % total)}
            className="absolute left-0 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[#10662A]/15 bg-white text-[#10662A] shadow-[0_8px_20px_rgba(16,102,42,0.15)] transition hover:bg-[#10662A] hover:text-white sm:-left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next product"
            onClick={() => setCurrent((p) => (p + 1) % total)}
            className="absolute right-0 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[#10662A]/15 bg-white text-[#10662A] shadow-[0_8px_20px_rgba(16,102,42,0.15)] transition hover:bg-[#10662A] hover:text-white sm:-right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex justify-center gap-1.5">
          {loanProducts.map((loan, i) => (
            <button
              key={loan.title}
              type="button"
              aria-label={`Show ${loan.title}`}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-7 bg-[#10662A]" : "w-2 bg-[#10662A]/20 hover:bg-[#10662A]/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoanProductsSlider;


    