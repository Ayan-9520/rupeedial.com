// src/pages/CreditCards.tsx
import React, { useEffect, useRef, useState } from "react";
import { apiUrl } from "../config/api";
import { LoanQuickForm, type LoanQuickValues } from "../components/LoanQuickForm";
import { LoanHeroCopy } from "../components/LoanHeroCopy";
import { cardFigureNote } from "../components/loans/figureNotes";
import { usePageMeta } from "../hooks/usePageMeta";
import credit from "../assets/images/creditcard.png";

import sbi from "../assets/images/sbi.png";
import axis from "../assets/images/axis.png";
import hdfc from "../assets/images/hdfc.png";
import idbi from "../assets/images/idbi.png";
import icici from "../assets/images/icici.png";
import sbisave from "../assets/images/sbi-save.webp";

import tataneu from "../assets/images/tatat-neu.webp";
import american from "../assets/images/american.webp";
import hdfcdinner from "../assets/images/hdfc-dinner.webp";
import axisbank from "../assets/images/axis-bank.webp";
import vistra from "../assets/images/club-vistra.webp";
import idfcfirst from "../assets/images/idfc-first.webp";
import sbisimply from "../assets/images/sbi-simply.webp";
import ifdcbank from "../assets/images/idfc-firstbank.webp";
import amazonpay from "../assets/images/amazon-pay.webp";
import axisreserve from "../assets/images/axis-reserve.webp";
import axisace from "../assets/images/axis-ace.webp";
import platinum from "../assets/images/american-platinam.webp";

// ✅ TYPE
type Card = {
  id: number;
  name: string;
  image: string;
  rating: number;
  type: string;
  bestFor: string;
  rewardRate: string;
  joiningFee: string;
  annualFee: string;
  apr: string;
  url: string;
};

const cards: Card[] = [
  {
    id: 1,
    name: "SBI Cashback Credit Card",
    image: sbisave,
    rating: 4.8,
    type: "Cashback",
    bestFor: "Cashback",
    rewardRate: "1% to 5%",
    joiningFee: "₹999",
    annualFee: "₹999",
    apr: "45%",
    url: "/credit-card/sbi-cashback",
  },
  {
    id: 2,
    name: "Tata Neu Infinity HDFC Bank",
    image: tataneu,
    rating: 4.7,
    type: "Co-Branded",
    bestFor: "Reward Points",
    rewardRate: "1% to 5%",
    joiningFee: "₹1,499",
    annualFee: "₹1,499",
    apr: "41.88%",
    url: "/credit-card/tata-neu-infinity",
  },
  {
    id: 3,
    name: "American Express SmartEarn",
    image: american,
    rating: 4.5,
    type: "Premium",
    bestFor: "Rewards",
    rewardRate: "1% to 10%",
    joiningFee: "₹495",
    annualFee: "₹495",
    apr: "42%",
    url: "/credit-card/amex-smartearn",
  },
  {
    id: 4,
    name: "HDFC Diners Club Metal Edition",
    image: hdfcdinner,
    rating: 4.5,
    type: "Premium",
    bestFor: "Reward Points",
    rewardRate: "3.3% to 33%",
    joiningFee: "₹10,000",
    annualFee: "₹10,000",
    apr: "23.88%",
    url: "/credit-card/hdfc-diners-metal",
  },
  {
    id: 5,
    name: "Axis Bank MyZone",
    image: axisbank,
    rating: 4.5,
    type: "Regular",
    bestFor: "Lifestyle",
    rewardRate: "0.4%",
    joiningFee: "₹500",
    annualFee: "₹500",
    apr: "52.86%",
    url: "/credit-card/axis-myzone",
  },
  {
    id: 6,
    name: "Club Vistara IDFC FIRST Bank",
    image: vistra,
    rating: 4.8,
    type: "Co-Branded",
    bestFor: "Travel",
    rewardRate: "0.8% to 4%",
    joiningFee: "₹4,999",
    annualFee: "₹4,999",
    apr: "42%",
    url: "/credit-card/idfc-vistara",
  },
  {
    id: 7,
    name: "IDFC FIRST Bank Select",
    image: idfcfirst,
    rating: 4.8,
    type: "Regular",
    bestFor: "Lifestyle",
    rewardRate: "0.2% to 1.6%",
    joiningFee: "Free",
    annualFee: "Free",
    apr: "42%",
    url: "/credit-card/idfc-select",
  },
  {
    id: 8,
    name: "SBI SimplyCLICK",
    image: sbisimply,
    rating: 4.7,
    type: "Regular",
    bestFor: "Rewards",
    rewardRate: "0.25% to 2.5%",
    joiningFee: "₹499",
    annualFee: "₹499",
    apr: "42%",
    url: "/credit-card/sbi-simplyclick",
  },
  {
    id: 9,
    name: "IDFC FIRST Bank WOW",
    image: ifdcbank,
    rating: 4.7,
    type: "Regular",
    bestFor: "Students",
    rewardRate: "0.67%",
    joiningFee: "Free",
    annualFee: "Free",
    apr: "42%",
    url: "/credit-card/idfc-wow",
  },
  {
    id: 10,
    name: "Amazon Pay ICICI Bank",
    image: amazonpay,
    rating: 4.7,
    type: "Co-Branded",
    bestFor: "Cashback",
    rewardRate: "1% to 5%",
    joiningFee: "Free",
    annualFee: "Free",
    apr: "42%",
    url: "/credit-card/amazon-pay-icici",
  },
  {
    id: 11,
    name: "Axis Bank Reserve",
    image: axisreserve,
    rating: 4.7,
    type: "Premium",
    bestFor: "Lifestyle",
    rewardRate: "1.5% to 3%",
    joiningFee: "₹50,000",
    annualFee: "₹50,000",
    apr: "42.58%",
    url: "/credit-card/axis-reserve",
  },
  {
    id: 12,
    name: "Axis Bank Ace",
    image: axisace,
    rating: 4.6,
    type: "Regular",
    bestFor: "Cashback",
    rewardRate: "2% to 5%",
    joiningFee: "₹499",
    annualFee: "₹499",
    apr: "52.86%",
    url: "/credit-card/axis-ace",
  },
  {
    id: 13,
    name: "American Express Platinum",
    image: platinum,
    rating: 4.6,
    type: "Premium",
    bestFor: "Lifestyle",
    rewardRate: "1.25% to 2.5%",
    joiningFee: "₹60,000",
    annualFee: "₹60,000",
    apr: "42%",
    url: "/credit-card/amex-platinum",
  },
];


type FormState = {
  name: string;
  mobile: string;
  email: string;
  dob: string;
  income: number | "";
  hasCard?: "yes" | "no";
  pan?: string;
  gender?: "Male" | "Female" | "Other";
};

type Offer = {
  id: string;
  bank: string;
  card: string;
  preApproved: boolean;
  eligibility: number;
};
type SubmissionState =
  | "IDLE"
  | "PENDING"
  | "SUCCESS"
  | "APPROVED"
  | "PRE_APPROVED"
  | "DECLINED"
  | "ERROR";

type SubmissionResult = {
  offerId: string;
  bank: string;
  card: string;
  status: SubmissionState;
  message?: string;
};

type SubmissionLogEntry = {
  application: FormState & { submittedAt: string };
  results: SubmissionResult[];
  timestamp: string;
};

function bankFromCard(name: string): string {
  if (name.includes("SBI")) return "SBI Card";
  if (name.includes("HDFC")) return "HDFC Bank";
  if (name.includes("Axis")) return "Axis Bank";
  if (name.includes("ICICI")) return "ICICI Bank";
  if (name.includes("IDFC")) return "IDFC FIRST Bank";
  if (name.includes("American")) return "American Express";
  return "Other Bank";
}

function joiningFeeAmount(fee: string): number {
  if (/free/i.test(fee)) return 0;
  return Number(fee.replace(/[^\d]/g, "")) || 0;
}

const FIELD =
  "mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#10662A] focus:ring-2 focus:ring-[#10662A]/15";

const BANK_LOGO_MAP: Record<string, string> = {
  "HDFC Bank": hdfc,
  "SBI Card": sbi,
  "Axis Bank": axis,
 "ICICI Bank": icici,
  "IDFC FIRST Bank": idfcfirst,
  "American Express": american,
  "IDBI Bank": idbi,
};

const SAMPLE_CARDS = [
  {
    id: "rewards",
    title: "Rupeedial Rewards Card",
    tagline: "High rewards across everyday spends",
    fee: "₹199/yr",
    perks: [
      "5% rewards on groceries",
      "Dining & travel bonuses",
      "Welcome voucher",
    ],
    accentFrom: "#7dd3fc",
    accentTo: "#60a5fa",
  },
  {
    id: "cashback",
    title: "Rupeedial Cashback Card",
    tagline: "Flat cashback with flexible EMI",
    fee: "₹0 first year",
    perks: ["2% cashback sitewide", "Fuel savings", "No-cost EMI options"],
    accentFrom: "#bbf7d0",
    accentTo: "#86efac",
  },
  {
    id: "travel",
    title: "Rupeedial Travel Card",
    tagline: "Miles, lounges & travel protection",
    fee: "₹499/yr",
    perks: ["Airport lounge access", "Airline miles", "Travel insurance"],
    accentFrom: "#fbcfe8",
    accentTo: "#f472b6",
  },
];

const CreditCards: React.FC = () => {
  usePageMeta(
    "Credit Cards Online – Check Eligibility & Apply | RupeeDial",
    "Explore credit cards from partner banks. RupeeDial helps you apply. The bank decides the card, the limit and the approval.",
    "/credit-cards"
  );

  const [form, setForm] = useState<FormState>({
   name: "",
  mobile: "",
  email: "",
  dob: "",
  income: "",
  hasCard: undefined,
  gender: undefined,
  });


  const [errors, setErrors] =
    useState<Partial<Record<keyof FormState, string>>>({});
  const [step, setStep] = useState<number>(1);
  const [offers, setOffers] = useState<Offer[] | null>(null);

  const [selectedOfferIds, setSelectedOfferIds] = useState<
    Record<string, boolean>
  >({});
  const [submissionStatuses, setSubmissionStatuses] = useState<
    Record<string, SubmissionState>
  >({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [cardFilter, setCardFilter] = useState("All");
  const [focusCard, setFocusCard] = useState<string | null>(null);

  const [submitModalOpen, setSubmitModalOpen] = useState<boolean>(false);
  const [submissionLog, setSubmissionLog] = useState<SubmissionLogEntry[]>([]);

  const logoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = logoRef.current;
    if (!el) return;
    let rafId = 0;
    let pos = 0;
    const speed = 0.45;
    const loop = () => {
      pos += speed;
      if (pos > el.scrollWidth / 2) pos = 0;
      el.scrollLeft = pos;
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validateStep1 = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name || form.name.trim().length < 2)
      e.name = "Please enter your full name.";
    if (!/^[6-9]\d{9}$/.test(String(form.mobile)))
      e.mobile = "Enter a valid 10-digit mobile number.";
    if (!form.hasCard) {
  e.hasCard = "Please select option";
}
if (!form.pan || !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(form.pan)) {
  e.pan = "Enter valid PAN (ABCDE1234F)";
}
if (!form.dob) {
  e.dob = "Enter your date of birth.";
} else {
const today = new Date();
const dob = new Date(form.dob);
let age = today.getFullYear() - dob.getFullYear();
const m = today.getMonth() - dob.getMonth();

if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
  age--;
}
  if (age < 18) e.dob = "You must be at least 18 years old";
}
    if (!/^\S+@\S+\.\S+$/.test(String(form.email)))
      e.email = "Enter a valid email address.";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    const incomeNum = Number(form.income || 0);
   if (!incomeNum || incomeNum <= 0) {
  e.income = "Enter your monthly income.";
} else if (incomeNum < 15000) {
  e.income = "Minimum income should be ₹15,000";
}
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onProceed = (): void => {
    if (step === 1) {
      if (!validateStep1()) return;
      setStep(2);
      setTimeout(
        () =>
          document
            .getElementById("income-section")
            ?.scrollIntoView({ behavior: "smooth", block: "center" }),
        120
      );
    } else if (step === 2) {
      if (!validateStep2()) return;
    





const income = Number(form.income || 0);
const eligibility = Math.min(Math.round(income * 3), 500000);
const feeCap = form.hasCard === "yes" ? (income >= 100000 ? 60000 : 5000) : income >= 50000 ? 1500 : 499;
const matched = cards
  .filter((card) => joiningFeeAmount(card.joiningFee) <= feeCap)
  .sort((a, b) => joiningFeeAmount(a.joiningFee) - joiningFeeAmount(b.joiningFee))
  .slice(0, 4);
const picked = focusCard ? cards.find((card) => card.name === focusCard) : undefined;
const shortlist = picked && !matched.some((card) => card.id === picked.id) ? [picked, ...matched].slice(0, 5) : matched;
const generated: Offer[] = shortlist.map((card) => ({
  id: String(card.id),
  bank: bankFromCard(card.name),
  card: card.name,
  preApproved: joiningFeeAmount(card.joiningFee) === 0 || income >= 40000,
  eligibility,
}));
setOffers(generated);
      const defaultSelection: Record<string, boolean> = {};
      generated.forEach((o) => (defaultSelection[o.id] = !!o.preApproved));
      setSelectedOfferIds(defaultSelection);

      setStep(3);
      setTimeout(
        () =>
          document
            .getElementById("offers-section")
            ?.scrollIntoView({ behavior: "smooth", block: "center" }),
        140
      );
    }
  };

  // Offer selection helper
  const toggleOfferSelection = (id: string): void => {
    setSelectedOfferIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // image onError handler
  const handleImgError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    e.currentTarget.src = credit;
  };

const submitApplication = async (chosen: Offer[]) => {
  const formData = new FormData();

  formData.append(
    "cardDetails",
    JSON.stringify({
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      email: form.email.trim(),
      dob: form.dob,
      pan: form.pan?.trim(),
      income: form.income,
      gender: form.gender,
    })
  );

  formData.append(
    "selectedBanks",
    JSON.stringify(chosen.map((offer) => ({ bankName: offer.bank, cardName: offer.card })))
  );

  const res = await fetch(apiUrl("credit-card/apply"), { method: "POST", body: formData });
  const text = await res.text();
  let data: { success?: boolean; leadId?: string; message?: string } | null = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    throw new Error("Server returned an invalid response. Please try again.");
  }
  if (!res.ok || !data?.success || !data.leadId) {
    throw new Error(data?.message || "Could not submit. Please try again.");
  }
  return data;
};

const submitSelectedOffers = async (onlyId?: string): Promise<void> => {
  if (!offers) return;
  if (isSubmitting) return;

  const selected = onlyId ? offers.filter((o) => o.id === onlyId) : offers.filter((o) => selectedOfferIds[o.id]);

  if (selected.length === 0) {
    setNotice("Select at least one card before submitting.");
    return;
  }
  setNotice(null);

  setSubmitModalOpen(false);
  setIsSubmitting(true);
  setStep(4);

  const pending: Record<string, SubmissionState> = {};
  selected.forEach(o => (pending[o.id] = "PENDING"));
  setSubmissionStatuses(pending);

  try {
    const response = await submitApplication(selected);
    setLeadId(response.leadId || null);

    const successStatuses: Record<string, SubmissionState> = {};
    selected.forEach((o) => {
      successStatuses[o.id] = "SUCCESS";
    });

    setSubmissionStatuses(successStatuses);

    setTimeout(() => setStep(5), 800);

  } catch (err: any) {
    setNotice(err?.message || "Could not submit. Please try again.");

    const errorStatuses: Record<string, SubmissionState> = {};
    selected.forEach(o => (errorStatuses[o.id] = "ERROR"));

    setSubmissionStatuses(errorStatuses);
  } finally {
    setIsSubmitting(false);
  }
};



  const resetFlow = (): void => {
  setForm({
  name: "",
  mobile: "",
  email: "",
  dob: "",
  income: "",
  hasCard: undefined,
  pan: "",
  gender: undefined,
});
    setErrors({});
    setStep(1);
    setOffers(null);
    setSelectedOfferIds({});
    setSubmissionStatuses({});
    setSubmissionLog([]);
    setLeadId(null);
    setNotice(null);
    setFocusCard(null);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onProceed();
  };

  const [ccNote, setCcNote] = useState("");
  const [ccDone, setCcDone] = useState("");
  const [ccBusy, setCcBusy] = useState(false);
  const submitCard = async (values: LoanQuickValues) => {
    setCcNote("");
    setCcBusy(true);
    try {
      const formData = new FormData();
      formData.append("cardDetails", JSON.stringify({
        name: values.fullName.trim(),
        mobile: values.mobile,
        email: values.email.trim(),
        income: values.income,
        city: values.city.trim(),
        employmentType: values.employmentType,
      }));
      formData.append("selectedBanks", JSON.stringify([{ bankName: "To be matched", cardName: "To be matched" }]));
      const res = await fetch(apiUrl("credit-card/apply"), { method: "POST", body: formData });
      const text = await res.text();
      let json: { success?: boolean; leadId?: string; message?: string } | null = null;
      try { json = text ? JSON.parse(text) : null; } catch { throw new Error("Server returned an invalid response"); }
      if (!res.ok || !json || json.success === false) throw new Error(json?.message || "Could not submit");
      setCcDone(json.leadId || "received");
    } catch (err) {
      setCcNote(err instanceof Error ? err.message : "Could not submit");
    } finally {
      setCcBusy(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f4faf6] pb-10 text-slate-900 overflow-x-hidden">
      {/* HERO */}
      <section className="border-b border-slate-100 bg-[#F5FFF8]">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-col items-start gap-10 md:flex-row">
            <div className="min-w-0 flex-1">
              <LoanHeroCopy
                badge="Credit Card"
                title="Credit Cards Online – Compare & Apply"
                description="One form for cards from partner banks. This page does not check your credit score."
                points={[
                  "Cards from leading banks",
                  "Salaried and self-employed applicants",
                  "The bank sets the limit after its own check",
                  "A specialist calls with the card options",
                ]}
                chips={["The bank sets the fee", "The bank decides any credit check", "Approval time is not fixed"]}
                notes={{
                  credit: "The bank decides whether its credit check affects your score.",
                  call: "A specialist calls after you apply. The time is not fixed.",
                }}
                context={cardFigureNote}
              />
            </div>

        <div className="h-fit w-full max-w-[440px] shrink-0 self-start md:w-[440px]">
          <LoanQuickForm
            eyebrow="Credit card"
            title="Apply for a credit card"
            notice={ccNote}
            done={ccDone}
            busy={ccBusy}
            onSubmit={submitCard}
          />
        </div>
        {false && <div className="relative group flex justify-center">
  {/* Glow / Shadow Layer */}
  <div
    className="
      absolute -inset-4 
      rounded-2xl 
      opacity-0 
      group-hover:opacity-100 
      transition-all duration-300
      group-hover:shadow-[0_10px_30px_rgba(11,92,11,0.6)]
    "
  />

  {/* Main Image */}
  <img
    src={credit}
    alt="Credit Card Illustration"
    className="
      relative 
      w-[260px] sm:w-[300px] md:w-[340px] 
      h-auto 
      rounded-xl 
      object-contain
      transition-transform duration-300
      group-hover:scale-105
    "
  />
</div>}
</div>
</div>
        
      </section>

      {/* Eligibility card */}
      <section
        id="eligibility-card"
        className="mx-auto mt-8 hidden max-w-3xl px-4"
      >
        <article className="rounded-[1.6rem] border border-[#d8ecdd] bg-white p-6 shadow-[0_16px_40px_rgba(16,102,42,0.06)] md:p-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#1f1a2e]">
                Quick eligibility check
              </h2>
              <p className="text-sm text-slate-600">
                Complete 2 simple steps — instant results
              </p>
            </div>
            <div className="text-sm text-slate-500">Step {Math.min(step, 4)} of 4</div>
          </div>

          <div className="w-full bg-slate-100 h-3 rounded-full mb-6">
            <div
              className="h-3 rounded-full bg-[#10662A]"
              style={{
                width:
                  step === 1 ? "25%" : step === 2 ? "50%" : step === 3
                  ? "75%"
                  : "100%",
              }}
            />
          </div>

          <form onSubmit={handleFormSubmit} aria-labelledby="eligibility-heading">
            {step <= 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {step === 1 && (
                  <>
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-slate-700"
                      >
                        Full name
                      </label>
                      <input
                        id="name"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                      className={`${FIELD} ${errors.name ? "border-red-500" : "border-[#d8ecdd]"}`}
                        placeholder="As on ID"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="mobile"
                        className="block text-sm font-medium text-slate-700"
                      >
                        Mobile number
                      </label>
                      <input
                        id="mobile"
                        value={form.mobile}
                        onChange={(e) => {
  const val = e.target.value.replace(/\D/g, "");
  update("mobile", val);
}}
maxLength={10}
                       className={`${FIELD} ${errors.mobile ? "border-red-500" : "border-[#d8ecdd]"}`}
                        placeholder="10-digit mobile"
                        inputMode="numeric"
                      />
                      {errors.mobile && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.mobile}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-slate-700"
                      >
                        Email address
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value.toLowerCase())}
                       className={`${FIELD} ${errors.email ? "border-red-500" : "border-[#d8ecdd]"}`}
                        placeholder="name@example.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
  <label className="block text-sm font-medium">PAN Card</label>
  <input
    value={form.pan || ""}
    onChange={(e) => update("pan" as any, e.target.value.toUpperCase())}
  className={`${FIELD} ${errors.pan ? "border-red-500" : "border-[#d8ecdd]"}`}
  placeholder="ABCDE1234F (PAN)"
  required
  />
  {errors.pan && (
  <p className="mt-1 text-xs text-red-600">{errors.pan}</p>
)}
</div>
<div>
  <label className="block text-sm font-medium text-slate-700">
    Do you already have a credit card?
  </label>

  <select
    value={form.hasCard || ""}
    onChange={(e) => update("hasCard", e.target.value as "yes" | "no")}
    className={`${FIELD} ${errors.hasCard ? "border-red-500" : "border-[#d8ecdd]"}`}
  >
    <option value="">Select</option>
    <option value="yes">Yes, I already have one</option>
    <option value="no">No, this is my first card</option>
  </select>
  {errors.hasCard && <p className="mt-1 text-xs text-red-600">{errors.hasCard}</p>}
</div>
                    <div>
                      <label
                        htmlFor="dob"
                        className="block text-sm font-medium text-slate-700"
                      >
                        Date of birth
                      </label>
                      <input
                        id="dob"
                        type="date"
                        value={form.dob}
                        onChange={(e) => update("dob", e.target.value)}
                        className={`${FIELD} ${errors.dob ? "border-red-500" : "border-[#d8ecdd]"}`}
                      />
                      {errors.dob && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.dob}
                        </p>
                      )}
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div id="income-section">
                      <label
                        htmlFor="income"
                        className="block text-sm font-medium text-slate-700"
                      >
                        Net monthly income (₹)
                      </label>
                      <input
                        id="income"
                        value={String(form.income || "")}
                       onChange={(e) => {
  const val = e.target.value.replace(/\D/g, "");
  update("income", val === "" ? "" : Number(val));
}}
                        className={`${FIELD} ${errors.income ? "border-red-500" : "border-[#d8ecdd]"}`}
                        inputMode="numeric"
                        placeholder="e.g. 45000"
                      />
                      {errors.income && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.income}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700">
                        Gender (optional)
                      </label>
                      <div className="mt-2 flex gap-2">
                        {(
                          ["Male", "Female", "Other"] as FormState["gender"][]
                        ).map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => update("gender", g)}
                            className={`rounded-full border px-4 py-2 text-sm ${
                              form.gender === g
                                ? "border-[#10662A] bg-[#E8F7EC] font-semibold text-[#10662A]"
                                : "border-[#d8ecdd]"
                            }`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-2 text-sm text-slate-600">
                      <strong>Privacy:</strong> Soft pre-qualification — no
                      credit score impact. Data is encrypted.
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Step 3: offers */}
            {step === 3 && offers && (
              <div id="offers-section">
                <p className="text-sm text-slate-600 mb-3">
                  Select offers you want to submit. You can choose multiple
                  banks.
                </p>
  {/* ✅ ADD THIS LINE HERE */}
    <p className="text-xs text-slate-500 mb-2">
      You may select multiple banks. Final approval depends on bank verification.
    </p>
                <div className="space-y-3 mb-4">
                  <h3 className="font-semibold mb-2 text-[#0b5c0b]">
  Or choose your own card
</h3>

<select
  onChange={(e) => {
    const selectedCard = cards.find(c => c.name === e.target.value);

    if (selectedCard) {

      const newId = "manual-" + Date.now();

    setOffers(prev => {
 const exists = prev?.some(
  p => p.card === selectedCard.name && p.bank === bankFromCard(selectedCard.name)
);
  if (exists) return prev;

  return [
    ...(prev || []),
    {
      id: newId,
      bank: bankFromCard(selectedCard.name),
      card: selectedCard.name,
      preApproved: true,
      eligibility: Math.min(Math.round(Number(form.income || 0) * 3), 500000)
    }
  ];
});

      setSelectedOfferIds(prev => ({
        ...prev,
        [newId]: true
      }));
    }
  }}
  className="border px-3 py-2 rounded-md w-full mb-4"
>
  <option value="">Select Card</option>
  {cards.map(c => (
    <option key={c.id} value={c.name}>{c.name}</option>
  ))}
</select>
                  {offers.map((o: Offer) => (
                    <div
                      key={o.id}
                      className="flex flex-col md:flex-row md:items-center justify-between gap-4 border rounded-md p-4 bg-white"
                    >
                      <div className="flex items-start md:items-center gap-3 md:gap-4">
                       <img
  src={BANK_LOGO_MAP[o.bank] || credit}
  alt={o.bank}
  onError={handleImgError} 
  className="h-10 object-contain"
/>
                        
                        <div>
                          <div className="font-semibold">
                            {o.bank} —{" "}
                            <span className="text-sm text-slate-500">
                              {o.card}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500">
                            {o.preApproved ? "Pre-approved (Indicative)" : "Eligibility Based"}

                          </div>
                          <div className="text-xs text-slate-600">
                            Eligible approx ₹
                            {Number(o.eligibility || 0).toLocaleString()}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-3">
                        <label className="inline-flex items-center">
                          <input
                            type="checkbox"
                            checked={!!selectedOfferIds[o.id]}
                            onChange={() => toggleOfferSelection(o.id)}
                            className="h-5 w-5"
                          />
                        </label>
                        <button
                          type="button"
                          className="rounded-full bg-[#10662A] px-4 py-2 text-sm font-semibold text-white"
                          disabled={isSubmitting}
                          onClick={() => {
                            setSelectedOfferIds({ [o.id]: true });
                            void submitSelectedOffers(o.id);
                          }}
                        >
                          Apply to this bank
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-2 border rounded-md"
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmitModalOpen(true)}
                    className={`ml-auto px-6 py-3 rounded-md text-white shadow 
${isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-[#0b5c0b]"}`}
disabled={isSubmitting}
                    
                  >
                    Submit to Selected Banks
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: results */}
            {step === 4 && (
              <div id="results-section" className="space-y-4">
                <p className="text-sm text-slate-600">
                  Submission results. You can view individual bank decisions
                  below.
                </p>

                <div className="space-y-3">
                  {offers &&
  offers
    .filter((o) => selectedOfferIds[o.id]) // ✅ ONLY SELECTED BANKS
    .map((o: Offer) => {
      const status = submissionStatuses[o.id] || "PENDING";

                      return (
                        <div
                          key={o.id}
                          className="flex flex-col md:flex-row md:items-center justify-between gap-4 border rounded-md p-4 bg-white"
                        >
                          <div>
                            <div className="font-semibold">
                              {o.bank} —{" "}
                              <span className="text-sm text-slate-500">
                                {o.card}
                              </span>
                            </div>
                            <div className="text-xs text-slate-500">
                              Eligibility approx ₹
                              {Number(o.eligibility || 0).toLocaleString()}
                            </div>
                          </div>
                          <div className="text-sm">
                            <span
                              className={`px-3 py-1 rounded-full text-white ${
                                status === "PENDING"
                                  ? "bg-yellow-500"
                                  : status === "APPROVED"
                                  ? "bg-green-600"
                                  : status === "SUCCESS"
                                  ? "bg-sky-600"
                                  : status === "DECLINED"
                                  ? "bg-red-600"
                                  : "bg-gray-500"
                              }`}
                            >
                              {status}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                </div>

                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-4 py-2 border rounded-md"
                  >
                    Back to offers
                  </button>
                  <button
                    type="button"
                    onClick={() => resetFlow()}
                    className="ml-auto px-4 py-2 rounded-md bg-[#0b5c0b] text-white"
                  >
                    Start new application
                  </button>
                </div>
              </div>
            )}
{/* STEP 5: SUCCESS */}
{step === 5 && (
  <div className="text-center py-8 sm:py-10 px-4">
    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
      <svg
        className="w-10 h-10 text-green-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 13l4 4L19 7"
        />
      </svg>
    </div>

    <h2 className="text-2xl font-bold text-green-700 mb-2">
      Application Successful 🎉
    </h2>

    <p className="text-slate-600 mb-2">
  Your credit card application has been successfully submitted.
</p>

{leadId && (
  <p className="text-sm text-slate-500">
    Reference ID: <strong>{leadId}</strong>
  </p>
)}


    <button type="button" onClick={resetFlow} className="mt-5 rounded-full bg-[#10662A] px-6 py-2.5 text-sm font-semibold text-white">
      Check another card
    </button>
  </div>
)}

            {notice && <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{notice}</p>}
            <div className="mt-6 flex items-center gap-3">
              {step > 1 && step < 3 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="px-4 py-2 border rounded-md"
                >
                  Back
                </button>
              )}

              {step < 3 && (
               <button
  type="submit"
  disabled={isSubmitting}
  className={`ml-auto rounded-full px-6 py-3 text-sm font-semibold text-white shadow 
  ${isSubmitting ? "bg-gray-400" : "bg-[#10662A]"}`}
>
                  {step === 1 ? "Proceed" : "Show Offers"}
                </button>
              )}
            </div>
          </form>
        </article>
      </section>

    <section id="cards-section" className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#10662A]">Compare</p>
            <h2 className="text-2xl font-bold text-[#1f1a2e]">Cards from top banks</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", "Cashback", "Rewards", "Travel", "Lifestyle", "Students", "Premium"].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setCardFilter(chip)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${cardFilter === chip ? "bg-[#10662A] text-white" : "border border-[#d8ecdd] bg-white text-[#1f1a2e]"}`}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {cards.filter((card) => cardFilter === "All" || card.type === cardFilter || card.bestFor === cardFilter || (cardFilter === "Rewards" && card.bestFor.toLowerCase().includes("reward"))).map((card) => (
            <div
              key={card.id}
              className="flex flex-col items-start gap-4 rounded-2xl border border-[#d8ecdd] bg-white p-4 shadow-[0_8px_24px_rgba(16,102,42,0.04)] md:flex-row md:items-center md:p-5"
            >
              {/* IMAGE */}
              <div className="w-full md:w-1/6 text-center">
                <img
                  src={card.image}
                 alt={card.name}
                  className="mx-auto h-28 object-contain"
                />
              </div>

              {/* INFO */}
              <div className="w-full md:w-4/6 px-0 md:px-4">
                <h2 className="text-lg font-semibold">{card.name}</h2>

                <div className="text-yellow-500 text-sm mb-1">
                  ★★★★★ <span className="text-slate-500">({card.rating})</span>
                </div>

                <div className="flex flex-wrap gap-2 text-xs mb-2">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                    {card.type}
                  </span>
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                    Often used for {card.bestFor}
                  </span>
                </div>

               <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm text-slate-600">
                  <div>
                    Reward Rate
                    <div className="font-semibold">{card.rewardRate}</div>
                  </div>
                  <div>
                    Joining Fee
                    <div className="font-semibold">{card.joiningFee}</div>
                  </div>
                  <div>
                    Annual Fee
                    <div className="font-semibold">{card.annualFee}</div>
                  </div>
                  <div>
                    APR
                    <div className="font-semibold">{card.apr}</div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="w-full md:w-1/6 text-center mt-4 md:mt-0">
                <button
  type="button"
  onClick={() => {
  setFocusCard(card.name);
  setStep(1);
  document.getElementById("eligibility-card")?.scrollIntoView({ behavior: "smooth" });
}}
  className="inline-block w-full rounded-full bg-[#10662A] px-5 py-2.5 text-sm font-semibold text-white md:w-auto"
>
  Apply Now
</button>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
      <section className="mx-auto hidden max-w-7xl px-4 py-12">
        <h3 className="text-2xl font-bold text-[#0b5c0b] mb-6 text-center">
          Popular Cards — Compare Benefits
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {SAMPLE_CARDS.map((c) => (
            <article
              key={c.id}
              className="bg-white rounded-xl shadow p-6 flex flex-col"
            >
              <div
                className="inline-block px-3 py-2 rounded text-white font-semibold mb-4"
                style={{
                  background: `linear-gradient(90deg, ${c.accentFrom}, ${c.accentTo})`,
                }}
              >
                {c.title.split(" ")[1]}
              </div>
              <h4 className="text-lg font-semibold mb-1">{c.title}</h4>
              <p className="text-sm text-slate-600 mb-4">{c.tagline}</p>
              <ul className="text-sm text-slate-700 mb-4 space-y-2 flex-1">
                {c.perks.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <svg
                      className="w-4 h-4 mt-1 text-green-500"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-between">
                <div className="text-sm text-slate-500">
                  Starting {c.fee}
                </div>
                <div className="flex gap-2">
                  <button className="border px-3 py-2 rounded-md text-slate-700">
                    Details
                  </button>
                  <button className="bg-[#0b5c0b] text-white px-3 py-2 rounded-md">
                    Apply
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Benefits & FAQ */}
      <section className="max-w-7xl mx-auto px-4 pb-20 space-y-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h4 className="text-xl font-bold text-[#0b5c0b] mb-4">
            Why Rupeedial for Cards?
          </h4>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#34D399] to-[#60a5fa] text-white flex items-center justify-center font-semibold">
                Q
              </div>
              <div>
                <div className="font-semibold">Quick pre-qualification</div>
                <div className="text-sm text-slate-600">
                  Soft checks give a pre-qualified shortlist instantly.
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-[#0b5c0b] text-white flex items-center justify-center font-semibold">
                C
              </div>
              <div>
                <div className="font-semibold">Compare & choose</div>
                <div className="text-sm text-slate-600">
                  Side-by-side comparison of fees, rewards and benefits.
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-[#0ea5e9] text-white flex items-center justify-center font-semibold">
                S
              </div>
              <div>
                <div className="font-semibold">Secure process</div>
                <div className="text-sm text-slate-600">
                  Bank-grade encryption and minimal data collection.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h4 className="text-lg font-bold text-[#0b5c0b] mb-3">
            Frequently asked questions
          </h4>
          <div className="space-y-3">
            <details className="p-4 border rounded-md">
              <summary className="font-medium cursor-pointer">
                Does eligibility check affect my credit score?
              </summary>
              <p className="mt-2 text-sm text-slate-600">
                No — pre-qualification is a soft inquiry and does not impact
                your credit score.
              </p>
            </details>

            <details className="p-4 border rounded-md">
              <summary className="font-medium cursor-pointer">
                What documents are typically required?
              </summary>
              <p className="mt-2 text-sm text-slate-600">
                PAN, Aadhaar, last 3 months bank statements, and income proof
                for some cards.
              </p>
            </details>

            <details className="p-4 border rounded-md">
              <summary className="font-medium cursor-pointer">
                How long does final approval take?
              </summary>
              <p className="mt-2 text-sm text-slate-600">
                Final approval depends on bank verification — typically 1–7
                business days.
              </p>
            </details>
          </div>
        </div>
      </section>

     
      {/* Confirmation modal */}
      {submitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-xl shadow-lg max-w-lg w-full p-4 sm:p-6 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold mb-2">Confirm submission</h3>
            <p className="text-sm text-slate-600 mb-4">
              You're about to submit your application to the selected banks.
              This will start the application process with each bank and show
              instant results if available.
            </p>

            <div className="mb-4">
              <strong>Selected banks:</strong>
              <ul className="mt-2 ml-4 list-disc">
                {offers &&
                  offers
                    .filter((o) => selectedOfferIds[o.id])
                    .map((o) => (
                      <li key={o.id}>
                        {o.bank} — {o.card}
                      </li>
                    ))}
              </ul>
            </div>

            <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-3">
              <button
                onClick={() => setSubmitModalOpen(false)}
                className="px-4 py-2 border rounded-md"
              >
                Cancel
              </button>
             <button
  onClick={async () => {
    setSubmitModalOpen(false);
    await submitSelectedOffers();
  }}
  className="ml-auto px-6 py-3 rounded-md bg-[#0b5c0b] text-white flex items-center justify-center"
  disabled={isSubmitting}
>
  {isSubmitting ? (
    <span className="flex items-center gap-2">
      <svg
        className="animate-spin h-4 w-4 text-white"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v8H4z"
        ></path>
      </svg>
      Submitting...
    </span>
  ) : (
    "Confirm & Submit"
  )}
</button>
            </div>
          </div>
        </div>
      )}

      {/* Submission log (debug) */}
      {submissionLog.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 pb-12">
          <h4 className="text-sm text-slate-600 mb-2">
            Submission history (local)
          </h4>
          <div className="space-y-3">
            {submissionLog
              .slice()
              .reverse()
              .map((entry, idx) => (
                <div
                  key={idx}
                  className="bg-white p-3 rounded-md shadow-sm border text-xs"
                >
                  <div className="text-slate-700">
                    Submitted at:{" "}
                    {new Date(entry.timestamp).toLocaleString()}
                  </div>
                  <div className="mt-2">
                    {entry.results.map((r, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between"
                      >
                        <div>
                          <strong>{r.bank}</strong> — {r.card}
                        </div>
                        <div className="text-sm text-slate-500">
                          {r.status}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </section>
        
      )}
      <section className="mt-10 bg-green-50 py-6">
  <div className="max-w-6xl mx-auto px-4">

    <h2 className="text-xl font-bold text-[#10662A] text-center mb-4">
      Credit Cards – Frequently Asked Questions
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          Who is eligible for a credit card?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          Salaried or self-employed individuals with stable income and good
          credit history are eligible for credit cards.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          Does credit card application affect credit score?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          The bank decides whether its check is a soft or a hard enquiry. Ask the bank before you consent to a credit check.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          What documents are required for credit card?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          PAN, Aadhaar, income proof and address proof are generally required by
          banks.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          How long does credit card approval take?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          Credit card approval time is set by the bank. This page does not promise a number of days.
        </p>
      </details>

    </div>
    <p className="mt-6 text-center text-xs text-slate-600">
      RupeeDial is a facilitator. It does not issue credit cards. The bank decides the card, the fee and the limit. Related pages:{" "}
      <a className="font-semibold text-[#10662A]" href="/personal-loan">Personal Loan</a>,{" "}
      <a className="font-semibold text-[#10662A]" href="/check-eligibility">Check Eligibility</a>.
    </p>
  </div>
</section>

    </main>
  );
};

export default CreditCards;
