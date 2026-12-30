import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Landmark,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import yashpal from "../../assets/images/yashpal.jpg";
import vipin from "../../assets/images/vipin.jpg";
import Anita from "../../assets/images/Anita Singh.png";
import Ayan from "../../assets/images/Ayan.jpeg";

import sbi from "../../assets/images/sbi.png";
import bob from "../../assets/images/bob.png";
import pnb from "../../assets/images/pnb.png";
import indian from "../../assets/images/indian-bank.png";
import canara from "../../assets/images/canara.png";
import central from "../../assets/images/central.png";
import axis from "../../assets/images/axis.png";
import bandhan from "../../assets/images/bandhan.jpg";
import idbi from "../../assets/images/idbi.png";
import kotak from "../../assets/images/kotak.png";
import au from "../../assets/images/au.jpg";
import hdbi from "../../assets/images/hdbi.jpg";
import tcl from "../../assets/images/tcl-logo.webp";
import bajaj from "../../assets/images/bajaj.jpg";
import mahindra from "../../assets/images/mahindra.jpg";
import boi from "../../assets/images/boi.png";
import uco from "../../assets/images/uco.png";
import union from "../../assets/images/union.png";
import ios from "../../assets/images/ios.jpg";
import hdfc from "../../assets/images/hdfc-b.png";
import icici from "../../assets/images/icici.png";
import yes from "../../assets/images/yes.png";
import psb from "../../assets/images/psb.jpg";
import maharastra from "../../assets/images/maharastra.png";

import msme from "../../assets/images/msme.png";
import rxil from "../../assets/images/rxil.png";
import gst from "../../assets/images/gst.png";
import udyog from "../../assets/images/udhyog.png";
import gem from "../../assets/images/gem.png";
import udyam from "../../assets/images/udyam.png";
import mudra from "../../assets/images/mudra.png";

/* ================= STORIES ================= */
const stories = [
  { name: "Yashpal Singh", city: "Delhi", when: "2 months ago", img: yashpal, text: "Amazing service — got my loan processed quickly." },
  { name: "Vipin Bhel", city: "Mumbai", when: "1 month ago", img: vipin, text: "Smooth experience. Highly recommended." },
  { name: "Anita Singh", city: "Bengaluru", when: "3 months ago", img: Anita, text: "Quick approvals and great support." },
  { name: "Mohd Ayan", city: "Uttar Pradesh", when: "2 weeks ago", img: Ayan, text: "Excellent — friendly team and best offers." },
];

/* ================= BANK LOGOS ================= */
const bankLogos = [
  { name: "Punjab & Sind Bank", logo: psb },
  { name: "Union Bank of India", logo: union },
  { name: "Bank of Baroda", logo: bob },
  { name: "Bank of India", logo: boi },
  { name: "Indian Bank", logo: indian },
  { name: "Canara Bank", logo: canara },
  { name: "Indian Overseas Bank", logo: ios },
  { name: "Bank of Maharashtra", logo: maharastra },
  { name: "Central Bank of India", logo: central },
  { name: "UCO Bank", logo: uco },
  { name: "Punjab National Bank", logo: pnb },
  { name: "State Bank of India", logo: sbi },
  { name: "HDFC Bank", logo: hdfc },
  { name: "Axis Bank", logo: axis },
  { name: "Yes Bank", logo: yes },
  { name: "Bandhan Bank", logo: bandhan },
  { name: "Kotak Mahindra", logo: kotak },
  { name: "AU Small Finance Bank", logo: au },
  { name: "ICICI Bank", logo: icici },
  { name: "IDBI Bank", logo: idbi },
  { name: "HDB Financial", logo: hdbi },
  { name: "Tata Capital", logo: tcl },
  { name: "Bajaj Finance", logo: bajaj },
  { name: "Mahindra Finance", logo: mahindra },
];

/* ================= RELATED SERVICES ================= */
const relatedServices = [
  { alt: "MSME Loan", src: msme, link: "/msme-loan", label: "MSME Loan" },
  { alt: "RXIL", src: rxil, link: "/export-finance", label: "Export Finance" },
  { alt: "GST Loan", src: gst, link: "/business-loan", label: "Business Loan" },
  { alt: "Udyog", src: udyog, link: "/working-capital-loan", label: "Working Capital" },
  { alt: "GEM", src: gem, link: "/msme-loan", label: "MSME Services" },
  { alt: "Udyam", src: udyam, link: "/msme-loan", label: "Udyam Registration" },
  { alt: "Mudra", src: mudra, link: "/mudra-loan", label: "Mudra Loan" },
];

/* ================= FAQ ================= */
const faqs = [
  {
    q: "Is RupeeDial a direct loan provider?",
    a: "No. RupeeDial is a loan assistance and comparison platform. We help customers compare loan offers across multiple banks and NBFCs.",
  },
  {
    q: "Do you charge any fees?",
    a: "RupeeDial does not charge any advance or hidden fees. All approvals are subject to bank or NBFC policies.",
  },
  {
    q: "Which loans can I compare on RupeeDial?",
    a: "You can compare MSME loans, personal loans, home loans, Mudra loans, LAP, education loans and business loans.",
  },
  {
    q: "Is my data safe on RupeeDial?",
    a: "Yes. We follow secure data handling practices and work only with verified banking partners.",
  },
];

const HomeBottomSection = () => {
  const storiesRef = useRef<HTMLDivElement | null>(null);
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const scrollStories = (dir: "left" | "right") => {
    if (!storiesRef.current) return;
    storiesRef.current.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* ================= CUSTOMER STORIES ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f3faf5] to-[#e9f6ed] py-16 sm:py-20">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#10662A]/[0.06] blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#390A5D]/[0.05] blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10662A]/15 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10662A] shadow-sm">
              <Star className="h-3 w-3 fill-[#10662A] text-[#10662A]" /> Customer stories
            </span>
            <h2 className="mt-4 text-[28px] font-bold tracking-tight text-[#10662A] sm:text-[34px]">
              Trusted by Customers Across India
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#5c4d72] sm:text-[15px]">
              Real borrowers who compared offers and got their loan with RupeeDial.
            </p>
          </div>

          <div className="relative mt-10">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-[#f3faf5] to-transparent sm:block" aria-hidden />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-[#eef8f1] to-transparent sm:block" aria-hidden />

            <div
              ref={storiesRef}
              className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-6 pt-2 sm:px-10"
            >
              {stories.map((s) => (
                <article
                  key={s.name}
                  className="group relative flex w-[290px] flex-shrink-0 snap-start flex-col rounded-2xl border border-[#e2efe6] bg-white p-6 shadow-[0_10px_30px_rgba(16,102,42,0.07)] transition duration-300 hover:-translate-y-1.5 hover:border-[#10662A]/30 hover:shadow-[0_18px_40px_rgba(16,102,42,0.14)] sm:w-[320px]"
                >
                  <div className="absolute inset-x-6 top-0 h-[3px] rounded-b-full bg-gradient-to-r from-[#10662A] via-[#2a9d4f] to-[#10662A] opacity-0 transition group-hover:opacity-100" aria-hidden />
                  <div className="flex items-start justify-between">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <Quote className="h-8 w-8 fill-[#10662A]/10 text-[#10662A]/20" />
                  </div>

                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-gray-800">“{s.text}”</p>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#eef5f0] pt-4">
                    <img
                      src={s.img}
                      alt={s.name}
                      loading="lazy"
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-[#10662A]/20 ring-offset-2"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-gray-900">{s.name}</p>
                      <p className="flex items-center gap-1 text-xs text-gray-500">
                        <MapPin className="h-3 w-3 text-[#10662A]/70" /> {s.city}
                        <span className="text-gray-300">•</span> {s.when}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              aria-label="Previous stories"
              onClick={() => scrollStories("left")}
              className="absolute left-0 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[#10662A]/15 bg-white text-[#10662A] shadow-[0_8px_20px_rgba(16,102,42,0.15)] transition hover:bg-[#10662A] hover:text-white sm:-left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next stories"
              onClick={() => scrollStories("right")}
              className="absolute right-0 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[#10662A]/15 bg-white text-[#10662A] shadow-[0_8px_20px_rgba(16,102,42,0.15)] transition hover:bg-[#10662A] hover:text-white sm:-right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#10662A]/[0.05] blur-3xl" aria-hidden />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[0.85fr_1.4fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10662A]/15 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10662A] shadow-sm">
              <HelpCircle className="h-3 w-3" /> FAQ
            </span>
            <h2 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-[#10662A] sm:text-[34px]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm text-[#5c4d72] sm:text-[15px]">
              Everything you need to know about RupeeDial loan services.
            </p>

            <div className="mt-8 rounded-2xl bg-gradient-to-br from-[#14803a] to-[#0D4F20] p-6 text-white shadow-[0_18px_40px_rgba(16,102,42,0.25)]">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/15">
                <MessageCircle className="h-5 w-5" />
              </div>
              <p className="mt-4 text-lg font-semibold">Still have questions?</p>
              <p className="mt-1 text-sm text-white/80">Our loan experts are happy to help you choose the right option.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href="tel:+917982953129"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#10662A] transition hover:bg-[#E8F7EC]"
                >
                  <Phone className="h-4 w-4" /> Call us
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Contact <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((f, i) => {
              const open = openFAQ === i;
              return (
                <div
                  key={f.q}
                  className={`rounded-2xl border bg-white transition duration-300 ${
                    open
                      ? "border-[#10662A]/30 shadow-[0_14px_34px_rgba(16,102,42,0.12)]"
                      : "border-[#e2efe6] shadow-[0_6px_18px_rgba(16,102,42,0.05)] hover:border-[#10662A]/25"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFAQ(open ? null : i)}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span
                      className={`grid h-9 w-9 flex-shrink-0 place-items-center rounded-xl text-xs font-bold transition ${
                        open ? "bg-[#10662A] text-white" : "bg-[#E8F7EC] text-[#10662A]"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="flex-1 text-[15px] font-semibold text-[#390A5D] sm:text-base">{f.q}</h3>
                    <span
                      className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-full border transition duration-300 ${
                        open ? "rotate-45 border-[#10662A] bg-[#10662A] text-white" : "border-[#10662A]/20 text-[#10662A]"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 pl-[4.25rem] text-sm leading-relaxed text-[#5c4d72] sm:px-6 sm:pl-[4.5rem]">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= BANKS ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f3faf5] via-white to-[#f3faf5] py-16 sm:py-20">
        <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#10662A]/[0.06] blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#B0E9B2]/40 blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10662A]/15 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10662A] shadow-sm">
              <Landmark className="h-3 w-3" /> {bankLogos.length} lending partners
            </span>
            <h2 className="mt-4 text-[28px] font-bold tracking-tight text-[#10662A] sm:text-[34px]">
              Our Bank &amp; NBFC Partners
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#5c4d72] sm:text-[15px]">
              Compare offers from public sector banks, private banks and leading NBFCs, all in one place.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {bankLogos.map((b) => (
              <div
                key={b.name}
                className="group relative flex flex-col items-center rounded-2xl border border-[#e2efe6] bg-white px-3 pb-4 pt-5 text-center shadow-[0_6px_18px_rgba(16,102,42,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#10662A]/30 hover:shadow-[0_16px_34px_rgba(16,102,42,0.12)]"
              >
                <div className="absolute inset-x-5 top-0 h-[3px] rounded-b-full bg-gradient-to-r from-[#10662A] via-[#2a9d4f] to-[#10662A] opacity-0 transition group-hover:opacity-100" aria-hidden />
                <div className="grid h-14 w-full place-items-center">
                  <img
                    src={b.logo}
                    alt={b.name}
                    loading="lazy"
                    className="max-h-11 max-w-[80%] object-contain transition duration-300 group-hover:scale-110"
                  />
                </div>
                <p className="mt-3 text-xs font-medium leading-snug text-[#390A5D]">{b.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= RELATED SERVICES ================= */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10662A]/15 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10662A] shadow-sm">
              <Sparkles className="h-3 w-3" /> Explore more
            </span>
            <h3 className="mt-4 text-[24px] font-bold tracking-tight text-[#10662A] sm:text-[28px]">Related Services</h3>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-7">
            {relatedServices.map((r) => (
              <Link
                key={r.label}
                to={r.link}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-[#e2efe6] bg-white p-4 text-center shadow-[0_6px_18px_rgba(16,102,42,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#10662A]/30 hover:shadow-[0_16px_34px_rgba(16,102,42,0.12)]"
              >
                <div className="grid h-14 w-full place-items-center rounded-xl bg-[#f6fbf7] p-2">
                  <img src={r.src} alt={r.alt} loading="lazy" className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105" />
                </div>
                <span className="flex items-center gap-1 text-xs font-semibold text-[#390A5D] transition group-hover:text-[#10662A]">
                  {r.label}
                  <ArrowRight className="h-3 w-3 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mx-auto mt-10 flex max-w-3xl items-start gap-2 rounded-xl border border-[#e2efe6] bg-[#f6fbf7] px-4 py-3 text-left">
            <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#10662A]" />
            <p className="text-xs leading-relaxed text-[#5c4d72]">
              RupeeDial is a loan assistance &amp; comparison platform. We do not provide loans directly. Final approval is
              subject to bank &amp; NBFC policies.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeBottomSection;

