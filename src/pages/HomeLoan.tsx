import React, { useMemo, useState } from "react";
import { apiUrl } from "../config/api";
import { usePageMeta } from "../hooks/usePageMeta";
import { LoanQuickForm, submitQuickLead, type LoanQuickValues } from "../components/LoanQuickForm";
import { LoanHeroCopy } from "../components/LoanHeroCopy";
import { loanFigureNote } from "../components/loans/figureNotes";
type Step = 1 | 2 | 3 | 4;


interface Step1Form {

  fullName: string;
  email: string;
  mobile: string;
  loanAmount: string;
  city: string;
  employmentType: string;
  formMonthlyIncome: string;
  existingEmi: string;
  companyType: string;
  workExperience: string;
  agreePrivacy: boolean;
  purpose: string;
  aadhaar: string;
  pan: string;
  propertyValue: string;
  cibilScore: string;
  age: string;
}

interface LoanDetails {

  fullName: string;
  email: string;
  mobile: string;
  loanAmount: number;
  city: string;
  employmentType: string;

  formMonthlyIncome: number;
  existingEmi: number;
  companyType: string;
  workExperience: string;
  purpose?: string;
  aadhaar?: string;
  pan?: string;
  age?: number;
cibilScore?: number;
 propertyValue: number;
}

interface Offer {
  id: string;
  bankName: string;
  code: string;
  processingTime: string;
  interestRate: number;
  emi: number;
  apr: number;
}



const offers: Offer[] = [
  // 🟢 GOVERNMENT + TOP BANKS
  {
    id: "sbi",
    bankName: "State Bank of India",
    code: "SBI",
    processingTime: "5 – 10 Days",
    interestRate: 8.35,
    emi: 0,
    apr: 8.7,
  },
  {
    id: "pnb",
    bankName: "Punjab National Bank",
    code: "PNB",
    processingTime: "7 – 10 Days",
    interestRate: 8.40,
    emi: 0,
    apr: 8.8,
  },
  {
    id: "bob",
    bankName: "Bank of Baroda",
    code: "BOB",
    processingTime: "6 – 9 Days",
    interestRate: 8.45,
    emi: 0,
    apr: 8.9,
  },
  {
    id: "canara",
    bankName: "Canara Bank",
    code: "CANARA",
    processingTime: "6 – 10 Days",
    interestRate: 8.40,
    emi: 0,
    apr: 8.8,
  },

  // 🔵 PRIVATE BANKS
  {
    id: "hdfc",
    bankName: "HDFC Bank",
    code: "HDFC",
    processingTime: "3 – 7 Days",
    interestRate: 8.50,
    emi: 0,
    apr: 8.9,
  },
  {
    id: "icici",
    bankName: "ICICI Bank",
    code: "ICICI",
    processingTime: "3 – 7 Days",
    interestRate: 8.55,
    emi: 0,
    apr: 9.0,
  },
  {
    id: "axis",
    bankName: "Axis Bank",
    code: "AXIS",
    processingTime: "4 – 8 Days",
    interestRate: 8.70,
    emi: 0,
    apr: 9.2,
  },
  {
    id: "kotak",
    bankName: "Kotak Mahindra Bank",
    code: "KOTAK",
    processingTime: "3 – 7 Days",
    interestRate: 8.65,
    emi: 0,
    apr: 9.1,
  },

  // 🟡 HOUSING FINANCE COMPANIES
  {
    id: "lic",
    bankName: "LIC Housing Finance",
    code: "LIC",
    processingTime: "5 – 8 Days",
    interestRate: 8.45,
    emi: 0,
    apr: 8.8,
  },
  {
    id: "hdfc_ltd",
    bankName: "HDFC Ltd (Housing Finance)",
    code: "HDFC LTD",
    processingTime: "5 – 7 Days",
    interestRate: 8.35,
    emi: 0,
    apr: 8.7,
  },

  // 🔴 NBFC (LOW CIBIL / FAST APPROVAL)
  {
    id: "bajaj",
    bankName: "Bajaj Finserv",
    code: "BAJAJ",
    processingTime: "24 – 48 Hours",
    interestRate: 9.25,
    emi: 0,
    apr: 9.8,
  },
  {
    id: "tata",
    bankName: "Tata Capital",
    code: "TATA",
    processingTime: "2 – 4 Days",
    interestRate: 9.10,
    emi: 0,
    apr: 9.6,
  },
  {
    id: "aditya",
    bankName: "Aditya Birla Housing Finance",
    code: "ABHFL",
    processingTime: "2 – 5 Days",
    interestRate: 9.30,
    emi: 0,
    apr: 9.9,
  },
];

const CITY_LIST = [
  "Delhi","Mumbai","Bengaluru","Chennai","Hyderabad","Pune",
  "Kolkata","Ahmedabad","Jaipur","Lucknow","Indore",
  "Bhopal","Patna","Surat","Nagpur","Chandigarh",
  "Noida","Gurgaon","Ghaziabad","Faridabad"
];

const PURPOSES = [
  "Purchase of New House / Flat",
  "Purchase of Resale Property",
  "Home Construction",
  "Home Renovation / Extension",
  "Plot Purchase + Construction",
  "Balance Transfer",
  "Balance Transfer with Top-Up",
];

// Real-use product types as used in PL business



const loanAmountOptions = [
  500000, 1000000, 2000000, 3000000, 5000000
];

interface BackendResponse {
  success: boolean;
  message?: string;
  leadId?: string;
}
const PROPERTY_LOAN_PERCENT = 0.85;
const HomeLoanPage: React.FC = () => {
  usePageMeta(
    "Home Loan Online – Check Eligibility & Apply | RupeeDial",
    "Explore a home loan for purchase, construction or a balance transfer. RupeeDial helps you apply. The lender decides the rate, amount and approval.",
    "/home-loan"
  );

  const [step, setStep] = useState<Step>(1);
  const [panel, setPanel] = useState<1 | 2 | 3>(1);
  const [sortBy, setSortBy] = useState<"interest" | "emi" | "processing">("interest");
  const [loadingEligibility, setLoadingEligibility] = useState(false);

  const [form, setForm] = useState<Step1Form>({

    fullName: "",
    email: "",
    mobile: "",
    loanAmount: "",
    city: "",
    employmentType: "",

    formMonthlyIncome: "",
    existingEmi: "",
    companyType: "",
    workExperience: "",
    agreePrivacy: false,
    purpose: "",
    aadhaar: "",
    pan: "",
    propertyValue: "1000000",
    cibilScore: "",
    age: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loanDetails, setLoanDetails] = useState<LoanDetails | null>(null);
  const [selectedBanks, setSelectedBanks] = useState<Offer[]>([]);
  const primaryBank = selectedBanks[0] || null;

  const selectedRate = primaryBank?.interestRate ?? 0;




  const [interestFilter, setInterestFilter] = useState<string[]>([]);
  const [processingFilter, setProcessingFilter] = useState<string[]>([]);


  const [canProceed, setCanProceed] = useState(false);
  const [agreeAppTerms, setAgreeAppTerms] = useState(false);
  const [docMode, setDocMode] = useState<"later" | "now">("later");

  const [uploaded, setUploaded] = useState<{
    kyc: File[];
    incomeProof: File[];
    bankStatement: File[];
    other: File[];
  }>({
    kyc: [],
    incomeProof: [],
    bankStatement: [],
    other: [],
  });

  const [leadId, setLeadId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // NEW: decline info

  const calculateEMI = (P: number, R: number, N: number) => {
    const monthlyRate = R / 12 / 100;
   if (!P || !R || !N) return 0;

return Math.round(
  (P * monthlyRate * Math.pow(1 + monthlyRate, N)) /
  (Math.pow(1 + monthlyRate, N) - 1)
);
  };
  const progressWidth = useMemo(() => `${(step / 4) * 100}%`, [step]);

  const maxLoan = useMemo(() => {
    const propertyValue = Number(form.propertyValue || 0);
    const income = Number(form.formMonthlyIncome || 0);
    const existingEmi = Number(form.existingEmi || 0);

if (propertyValue <= 0 || income <= 0) return 0;

    // LTV rule (bank)
   const ltvLoan = propertyValue * PROPERTY_LOAN_PERCENT;

    // FOIR rule
  let foir = 0.6; // salaried
if (form.employmentType === "self-employed") foir = 0.5;
if (form.employmentType === "professional") foir = 0.65;

    const eligibleEmi = Math.max(0, income * foir - existingEmi);

    if (eligibleEmi <= 0) return 0;

    const rate = 8.5 / 12 / 100;
    const tenure = 240;

    const incomeBasedLoan =
      (eligibleEmi * (Math.pow(1 + rate, tenure) - 1)) /
      (rate * Math.pow(1 + rate, tenure));

    let finalLoan = Math.min(ltvLoan, incomeBasedLoan);
// CIBIL impact
const cibil = Number(form.cibilScore || 0);
if (cibil < 600) finalLoan *= 0.5;
else if (cibil < 650) finalLoan *= 0.7;
else if (cibil < 700) finalLoan *= 0.8;
else if (cibil > 750) finalLoan *= 1.1;

// Age impact
const age = Number(form.age || 0);
if (age > 55) finalLoan *= 0.7;
else if (age > 50) finalLoan *= 0.8;
    if (form.companyType === "proprietorship") finalLoan *= 0.9;
    if (form.companyType === "govt") finalLoan *= 1.05;

    return Math.floor(finalLoan);
  }, [form]);

const cibil = loanDetails?.cibilScore ?? 700;

let filteredBanks = offers;

if (cibil < 700) {
  // low cibil → NBFC only
  filteredBanks = offers.filter(o =>
    ["bajaj", "tata", "aditya"].includes(o.id)
  );
} else {
  // good cibil → banks only
  filteredBanks = offers.filter(o =>
    !["bajaj", "tata", "aditya"].includes(o.id)
  );
}
  const filteredOffers = useMemo(() => {
    let list = filteredBanks.map((o) => {
  const age = Number(form.age || 30);
const maxTenure = Math.max(60 - age, 5) * 12;
const tenure = Math.min(maxTenure, 360);
     const cibil = loanDetails?.cibilScore ?? 700;

let adjustedRate = o.interestRate;

if (cibil > 750) adjustedRate -= 0.2;
else if (cibil < 700) adjustedRate += 0.5;

const emi = loanDetails
  ? calculateEMI(loanDetails.loanAmount, adjustedRate, tenure)
  : 0;

return { ...o, emi, interestRate: Math.round(adjustedRate * 100) / 100 };

  
    });

    // Interest rate filter
  if (interestFilter.length) {
  list = list.filter((o) => {
    return (
      (interestFilter.includes("upto9") && o.interestRate <= 9) ||
      (interestFilter.includes("9to10") && o.interestRate > 9 && o.interestRate <= 10) ||
      (interestFilter.includes("above10") && o.interestRate > 10)
    );
  });
}

    // Processing time filter
    if (processingFilter.length) {
      list = list.filter((o) => {
        if (processingFilter.includes("instant"))
          return o.processingTime.toLowerCase().includes("instant");
        if (processingFilter.includes("1to2"))
          return o.processingTime.includes("1 – 2");
       if (processingFilter.includes("3to7"))
  return o.processingTime.includes("5 – 7") || o.processingTime.includes("7 – 10");
        return true;
      });
    }

    // Sorting
    if (sortBy === "interest") list.sort((a, b) => a.interestRate - b.interestRate);
    if (sortBy === "emi") list.sort((a, b) => a.emi - b.emi);
    if (sortBy === "processing")
      list.sort((a, b) => a.processingTime.localeCompare(b.processingTime));

    return list;
  }, [interestFilter, processingFilter, sortBy, loanDetails, form.age]);


  // ---------- UI helper classes ----------
const fieldBase =
  "block h-12 w-full rounded-xl border bg-[#fbfdfb] px-4 text-[14px] text-[#1f1a2e] placeholder:text-slate-400 shadow-[0_1px_2px_rgba(16,102,42,0.04)] transition focus:bg-white focus:outline-none focus:ring-4";
const inputClass = (field: string) =>
  `${fieldBase} ${
    errors[field]
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
      : "border-[#d8ecdd] hover:border-[#b9dcc2] focus:border-[#10662A] focus:ring-[#10662A]/10"
  }`;
const selectClass = (field: string) => `${inputClass(field)} cursor-pointer`;
  const errorClass = "mt-1.5 text-xs font-medium text-red-600";

  const primaryBtnClass =
    "inline-flex items-center justify-center rounded-full bg-[#10662A] w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(16,102,42,0.22)] transition disabled:opacity-50 disabled:cursor-not-allowed";
  const successBtnClass =
    "inline-flex items-center justify-center rounded-lg bg-emerald-600 w-full sm:w-auto px-5 py-3 text-sm md:text-base font-semibold text-white shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed";
  const warningBtnClass =
    "inline-flex items-center justify-center rounded-lg bg-amber-500 w-full sm:w-auto px-5 py-3 text-sm md:text-base font-semibold text-black shadow-sm transition";
  const backBtnClass =
    "inline-flex items-center justify-center rounded-lg bg-slate-600 w-full sm:w-auto px-5 py-3 text-sm md:text-base font-semibold text-white shadow-sm transition";
  const outlineBtnClass =
    "inline-flex items-center justify-center rounded-full border border-[#cfe6d6] bg-white w-full sm:w-auto px-6 py-3 text-sm font-semibold text-[#1f1a2e] transition hover:border-[#10662A] hover:text-[#10662A]";

  const actionButtonsClass =
    "mt-2 flex flex-col-reverse gap-3 border-t border-[#eef5f0] pt-5 sm:flex-row sm:items-center sm:justify-end";

  const setFormValue = <K extends keyof Step1Form>(
    field: K,
    value: Step1Form[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field as string]: "" }));
  };

  // ---------- Handlers ----------
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const target = e.target as HTMLInputElement | HTMLSelectElement;
    const { id } = target;

    if (target instanceof HTMLInputElement && target.type === "checkbox") {
      const checked = target.checked;

      if (id === "privacyPolicy") {
        setForm((prev) => ({ ...prev, agreePrivacy: checked }));
        setErrors((prev) => ({ ...prev, agreePrivacy: "" }));
      }

      return;
    }

    const value = target.value;

    if (id === "aadhaar") {
      const digits = value.replace(/\D/g, "").slice(0, 12);
      setFormValue("aadhaar", digits as Step1Form["aadhaar"]);
      return;
    }

    if (id === "pan") {
      const cleaned = value
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "")
        .slice(0, 10);
      setFormValue("pan", cleaned as Step1Form["pan"]);
      return;
    }

    setForm((prev) => ({
      ...prev,
      [id]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [id]: "",
    }));
  };

  const validateStep1 = (): boolean => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/i;
    const aadhaarRegex = /^\d{12}$/;

   const propertyValueNum = Number(form.propertyValue);

if (!form.propertyValue || isNaN(propertyValueNum)) {
  newErrors.propertyValue = "Property value is required";
} else if (propertyValueNum < 500000) {
  newErrors.propertyValue = "Minimum property value must be ₹5,00,000";
}
if (!CITY_LIST.includes(form.city)) {
  newErrors.city = "Please select a valid city from list";
}
 if (!form.purpose) {
  newErrors.purpose = "Please select loan purpose";
}

// EXISTING EMI
if (form.existingEmi === "") {
  newErrors.existingEmi = "Please enter EMI (0 if none)";
} else if (Number(form.existingEmi) < 0) {
  newErrors.existingEmi = "EMI cannot be negative";
}
 

// AGE VALIDATION
if (!form.age || Number(form.age) < 21 || Number(form.age) > 60) {
  newErrors.age = "Age must be between 21 and 60";
}

// CIBIL VALIDATION
if (!form.cibilScore || Number(form.cibilScore) < 650) {
  newErrors.cibilScore = "Minimum CIBIL score should be 650";
}
  if (form.employmentType === "self-employed" && !["2-5","5-10","10+"].includes(form.workExperience)) {
  newErrors.workExperience = "Minimum 2 years required for self-employed";
}
    if (!form.fullName.trim())
      newErrors.fullName = "Please enter your full name";

    if (!form.email.trim() || !emailRegex.test(form.email))
      newErrors.email = "Please enter a valid email address";

    if (!form.mobile.trim() || form.mobile.length !== 10)
      newErrors.mobile = "Please enter a valid 10-digit mobile number";

    const loanAmountNum = Number(form.loanAmount || 0);
   

if (!form.loanAmount || loanAmountNum <= 0) {
  newErrors.loanAmount = "Please enter required loan amount";
} else if (loanAmountNum < 100000) {
  newErrors.loanAmount = "Minimum loan amount should be ₹1,00,000";
} else if (maxLoan <= 0 && Number(form.formMonthlyIncome || 0) > 0) {
  newErrors.loanAmount = "Your current income and EMIs do not leave room for a home loan EMI.";
} else if (loanAmountNum > maxLoan && maxLoan > 0) {
  newErrors.loanAmount = `Maximum eligible loan is ₹${maxLoan.toLocaleString("en-IN")}`;
}
     

    if (!form.city) newErrors.city = "Please select your city";

    if (!form.employmentType)
      newErrors.employmentType = "Please select employment type";



if (!form.formMonthlyIncome || Number(form.formMonthlyIncome) < 15000) {
  newErrors.formMonthlyIncome =
    "Please enter your monthly income (minimum ₹15,000).";
}
      
    if (!form.companyType) newErrors.companyType = "Please select company type";

    if (!form.workExperience)
      newErrors.workExperience = "Please select work experience";

    if (!form.agreePrivacy)
      newErrors.agreePrivacy = "You must agree to the privacy policy";

    if (form.aadhaar && !aadhaarRegex.test(form.aadhaar))
      newErrors.aadhaar = "Aadhaar must be 12 digits";

    if (form.pan && !panRegex.test(form.pan))
      newErrors.pan = "Please enter a valid PAN (e.g. ABCDE1234F)";


    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const continueToPersonal = () => {
    const propertyValueNum = Number(form.propertyValue);
    if (!form.propertyValue || Number.isNaN(propertyValueNum) || propertyValueNum < 500000) {
      setErrors((prev) => ({
        ...prev,
        propertyValue: "Minimum property value must be ₹5,00,000",
      }));
      return;
    }
    setErrors((prev) => ({ ...prev, propertyValue: "" }));
    setPanel(2);
    setTimeout(() => document.getElementById("hl-personal")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  const continueToIncome = () => {
    const next: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.fullName.trim()) next.fullName = "Please enter your full name";
    if (!form.email.trim() || !emailRegex.test(form.email)) next.email = "Please enter a valid email address";
    if (!form.mobile.trim() || form.mobile.length !== 10) next.mobile = "Please enter a valid 10-digit mobile number";
    if (!form.purpose) next.purpose = "Please select loan purpose";
    if (!form.age || Number(form.age) < 21 || Number(form.age) > 60) next.age = "Age must be between 21 and 60";
    if (!form.city || !CITY_LIST.includes(form.city)) next.city = "Please select a valid city from list";
    if (form.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/i.test(form.pan)) next.pan = "Please enter a valid PAN (e.g. ABCDE1234F)";
    if (form.aadhaar && !/^\d{12}$/.test(form.aadhaar)) next.aadhaar = "Aadhaar must be 12 digits";
    if (!form.loanAmount || Number(form.loanAmount) < 100000) next.loanAmount = "Minimum loan amount should be ₹1,00,000";
    setErrors(next);
    if (Object.keys(next).length) return;
    setPanel(3);
    setTimeout(() => document.getElementById("hl-income")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  const handleCheckEligibility = () => {
    // reset old decline message


    const isValid = validateStep1();
    const loanAmountNum = Number(form.loanAmount || 0);
    const existingEmiNum = Number(form.existingEmi || 0);




    
    if (!isValid) {
      const amount = loanAmountNum;
      if (amount > maxLoan && maxLoan > 0) {
        alert(
          `Based on your entered property value, your approximate home loan eligibility is ₹${maxLoan.toLocaleString("en-IN")}
.\n\nYou have entered a higher loan amount of ₹${amount.toLocaleString(
            "en-IN"
          )}.\n\nPlease reduce the loan amount within your indicative eligibility and try again.`
        );
      } else {
        alert("Please fill all required fields correctly.");
      }
      return;
    }




    // if passes, proceed as earlier
    const details: LoanDetails = {

      fullName: form.fullName.trim(),
      email: form.email.trim(),
      mobile: form.mobile.trim(),
      loanAmount: loanAmountNum,
      city: form.city,
      employmentType: form.employmentType,

    formMonthlyIncome: Number(form.formMonthlyIncome || 0),
      existingEmi: existingEmiNum,
      companyType: form.companyType,
      workExperience: form.workExperience,
      purpose: form.purpose || undefined,
      aadhaar: form.aadhaar ? form.aadhaar.trim() : undefined,
      pan: form.pan ? form.pan.trim().toUpperCase() : undefined,
      age: Number(form.age),
cibilScore: Number(form.cibilScore),
propertyValue: parseFloat(form.propertyValue) || 0,
    };

    setLoanDetails(details);
    setSelectedBanks([]);
    setStep(2);
    setTimeout(() => document.getElementById("pl-wizard")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    setLoadingEligibility(true);
    setCanProceed(false);

    setTimeout(() => {
      setLoadingEligibility(false);
    }, 1500);
  };

  const [quickNote, setQuickNote] = useState("");
  const [quickDone, setQuickDone] = useState("");
  const [quickBusy, setQuickBusy] = useState(false);
  const openQuick = async (values: LoanQuickValues) => {
    setQuickNote("");
    setQuickBusy(true);
    try {
      const income = Number(values.income || 0);
      const loanAmountNum = Number(values.loanAmount || 0);
      const leadId = await submitQuickLead("home-loan/apply", {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        mobile: values.mobile,
        loanAmount: loanAmountNum,
        propertyValue: loanAmountNum,
        city: values.city.trim(),
        employmentType: values.employmentType,
        formMonthlyIncome: income,
        monthlyIncome: income,
        existingEmi: Number(values.existingEmi || 0),
        purpose: values.purpose || values.extra,
      });
      setQuickDone(leadId);
    } catch (err) {
      setQuickNote(err instanceof Error ? err.message : "Could not submit");
    } finally {
      setQuickBusy(false);
    }
  };

  const handlePrev = () => {
    setStep((prev) => (prev > 1 ? ((prev - 1) as Step) : prev));
  };

  const handleNextFromStep2 = () => {
    if (!loanDetails) return;
    if (!canProceed) {
      alert("Please select an offer to proceed.");
      return;
    }
    setStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectOffer = (offer: Offer) => {
    setSelectedBanks((prev) => {
      const exists = prev.find((b) => b.id === offer.id);

      if (exists) {
        const updated = prev.filter((b) => b.id !== offer.id);
        setCanProceed(updated.length > 0);
        return updated;
      } else {
        const updated = [...prev, offer];
        setCanProceed(true);
        return updated;
      }
    });
  };

  const handleSubmitApplication = async (): Promise<void> => {
    if (!loanDetails) {
  alert("Loan details missing");
  return;
}


if (selectedBanks.length === 0) {
  alert("Please select at least one bank");
  return;
}
    if (!agreeAppTerms) {
      alert("Please agree to the terms and conditions.");
      return;
    }

    if (!loanDetails) {
      alert("Missing loan details.");
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();

      // JSON fields - backend expects these exact keys

      formData.append(
        "loanDetails",
        JSON.stringify({
          ...loanDetails,
          monthlyIncome: loanDetails.formMonthlyIncome,
        })
      );

      formData.append(
        "selectedBanks",
        JSON.stringify(
          selectedBanks.map((b) => ({
            id: b.id,
            bankName: b.bankName,
            interestRate: b.interestRate,
            emi: b.emi,
          }))
        )
      );




      if (docMode === "now") {
        uploaded.kyc.forEach((file) => formData.append("kyc[]", file));
        uploaded.incomeProof.forEach((file) => formData.append("incomeProof[]", file));
        uploaded.bankStatement.forEach((file) => formData.append("bankStatement[]", file));
        uploaded.other.forEach((file) => formData.append("other[]", file));
      }

      const res = await fetch(
        
        apiUrl("home-loan/apply"),
        {
          method: "POST",
          body: formData,
        }
      );

      // Pehle plain text lo
      const raw = await res.text();
      console.log("RAW RESPONSE:", raw);


      let json: BackendResponse | null = null;

try {
  json = raw ? JSON.parse(raw) : null;
} catch {
  throw new Error("Invalid server response");
}


      console.log("API Response:", json);

   if (!json || json.success === false) {
  throw new Error(json?.message || `Server error: ${res.status}`);
}

      // Success – backend leadId ya client-side fallback
    if (!json.leadId) {
  throw new Error("Lead ID missing from server");
}

const finalLeadId = json.leadId;
      setLeadId(finalLeadId);

      setStep(4);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to submit application";
      alert(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    key: "kyc" | "incomeProof" | "bankStatement" | "other"
  ) => {
    const picked = e.target.files ? Array.from(e.target.files) : [];
    const files = picked.filter(
      (f) => ["image/jpeg", "image/png", "application/pdf"].includes(f.type) && f.size <= 5 * 1024 * 1024
    );
    if (files.length < picked.length) {
      alert("Only PDF, JPG or PNG files up to 5 MB are accepted. Other files were skipped.");
    }
    setUploaded((prev) => ({ ...prev, [key]: files }));
  };

  const maskAadhaar = (a?: string) => {
    if (!a) return "—";
    if (a.length === 12) return `XXXX-XXXX-${a.slice(-4)}`;
    return `****${a.slice(-4)}`;
  };

  const maskPan = (p?: string) => {
    if (!p) return "—";
    return `***${p.slice(-3).toUpperCase()}`;
  };

  const handleDownloadApplication = () => {
    if (!loanDetails) {
      alert("Application details not available.");
      return;
    }

    const content = `
🟢 Rupeedial - Home Loan Application  
────────────────────────────────────────────

📌 Application Details
• Application ID: ${leadId || "-"}
• Bank: ${primaryBank ? primaryBank.bankName : "—"}

• Loan Amount: ₹ ${loanDetails.loanAmount.toLocaleString("en-IN")}
• Interest Rate: ${selectedRate}% p.a
Tenure: As per bank policy (15–30 years)
EMI: Indicative, subject to sanction


👤 Applicant Details
• Full Name: ${loanDetails.fullName}
• Email: ${loanDetails.email}
• Mobile: ${loanDetails.mobile}
• City: ${loanDetails.city}
• Company Type: ${loanDetails.companyType}
• Employment Type: ${loanDetails.employmentType}
• Monthly Income: ₹ ${loanDetails.formMonthlyIncome.toLocaleString("en-IN")}
• Existing EMIs: ₹ ${loanDetails.existingEmi.toLocaleString("en-IN")}
• Loan Purpose: ${loanDetails.purpose || "-"}

🕒 Generated At
${new Date().toLocaleString("en-IN")}

────────────────────────────────────────────
Thank you for choosing Rupeedial 💚
We will assist you throughout your loan journey!
`;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Rupeedial-Loan-Application-${leadId || "copy"}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
const reasons = [
  Number(form.cibilScore) < 650 && "Low CIBIL",
  Number(form.existingEmi) > Number(form.formMonthlyIncome) * 0.6 && "High EMI",
  Number(form.age) > 60 && "Age limit",
].filter(Boolean);

  // ---------- JSX ----------
  return (
    <div className="w-full">
      {/* HERO SECTION – PERSONAL LOAN */}
      <section className="w-full border-b border-[#d8ecdd] bg-gradient-to-br from-[#f7fdf8] to-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-8 md:flex-row md:gap-10 md:py-12">
          <div className="min-w-0 flex-1">
            <LoanHeroCopy
              badge="Home Loan"
              title="Home Loan Online – Compare & Apply"
              description="Finance a ready home, an under-construction property, or a balance transfer from leading banks and NBFCs."
              points={[
                "Purchase, construction and balance transfer",
                "Ready property or under construction",
                "Banks and NBFCs on one form",
                "A specialist calls for the property papers",
              ]}
              chips={["The lender sets the rate", "The lender decides any credit check", "Call time is not fixed"]}
              notes={{
                credit: "A lender decides whether its credit check affects your score.",
                call: "A specialist calls after you apply. The time is not fixed.",
              }}
              context={loanFigureNote}
            />
          </div>
          <div className="w-full h-fit w-full max-w-[440px] shrink-0 self-start md:w-[440px]">
            <LoanQuickForm
              eyebrow="Home loan"
              title="Apply for a home loan"
              extraLabel="Property"
              extraOptions={[{ value: "Ready property", label: "Ready property" }, { value: "Under construction", label: "Under construction" }]}
              notice={quickNote}
              done={quickDone}
              busy={quickBusy}
              onSubmit={openQuick}
            />
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="bg-white">
        {/* WIZARD SECTION */}
        <section id="pl-wizard" className="py-8">
          <div className="mx-auto max-w-6xl px-4">
            {/* Step wizard header */}
            {false && <div className="mb-5 rounded-2xl border border-[#d8ecdd] bg-white p-3 shadow-sm md:p-4">
              <div className="grid grid-cols-4 gap-2 text-center text-xs font-semibold text-[#390A5D]">
                {[
                  "Fill Personal Details",
                  "Compare Bank Offers",
                  "Complete Application",
                  "Loan Disbursal",
                ].map((title, index) => {
                  const stepNumber = (index + 1) as Step;
                  const isActive = step === stepNumber;
                  const isCompleted = step > stepNumber;

                  const base =
                    "flex h-11 items-center justify-center gap-2 rounded-lg border px-2 text-center";
                  const active =
                    "border-[#390A5D] bg-[#390A5D] text-white";
                  const completed =
                    "border-[#10662A] bg-[#10662A] text-white";
                  const inactive =
                    "border-slate-200 bg-slate-50 text-[#390A5D]";

                  const cls = isCompleted
                    ? `${base} ${completed}`
                    : isActive
                      ? `${base} ${active}`
                      : `${base} ${inactive}`;

                  return (
                    <div key={stepNumber} className={cls}>
                      <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] ${isActive || isCompleted ? "bg-white text-[#390A5D]" : "border border-[#d8ecdd] bg-white text-[#390A5D]"}`}>
                        {stepNumber}
                      </span>
                      <span>{title}</span>
                    </div>
                  );
                })}
              </div>

              {/* Progress bar */}
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-[#10662A] transition-all"
                  style={{ width: progressWidth }}
                />
              </div>
            </div>}

            {false && step === 1 && null}
            {false && step === 1 && (
              <div className="rounded-[1.75rem] border border-[#d8ecdd] bg-white p-4 shadow-[0_18px_50px_rgba(16,102,42,0.07)] sm:p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[#eef5f0] pb-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#10662A]">Home loan eligibility</p>
                    <h2 className="mt-1 text-xl font-bold text-[#1f1a2e] md:text-2xl">Tell us about the property and you</h2>
                  </div>
                  <span className="rounded-full bg-[#E8F7EC] px-3 py-1 text-xs font-semibold text-[#10662A]">
                    Part {panel} of 3 · about 2 minutes
                  </span>
                </div>

                {/* Eligibility + Loan Type */}
                <div className="mb-6 rounded-2xl border border-[#d8ecdd] bg-gradient-to-br from-[#f4faf6] to-white p-5 md:p-6">
                  <h3 className="mb-5 flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#10662A] text-sm font-bold text-white">1</span>
                    <span>
                      <span className="block text-[15px] font-bold text-[#1f1a2e]">Property</span>
                      <span className="block text-xs text-slate-500">Banks lend up to 85% of the property value</span>
                    </span>
                  </h3>
                  <div className="grid gap-x-6 gap-y-5 md:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]">
                        Property Value (₹) *
                      </label>
                     <input
  type="number"
  id="propertyValue"
  min={500000}
                        className={inputClass("propertyValue")}
                        value={form.propertyValue}
                        onChange={handleInputChange}
                      />
                      <p className="mt-1.5 text-[11.5px] text-slate-500">
                       Minimum property value: ₹5,00,000
                      </p>
                      {errors.propertyValue && (
                        <p className={errorClass}>{errors.propertyValue}</p>
                      )}

                    </div>


                    <div>
                      <label className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]">
                        Eligible Loan % of Property

                      </label>
                      <input
                        type="text"
                        className="block h-12 w-full rounded-xl border border-[#d8ecdd] bg-white/70 px-4 text-sm font-semibold text-[#10662A]"
                        value="Up to 85% of Property Value"
                        readOnly
                      />




                      <p className="mt-1.5 text-[11.5px] text-slate-500">
                        Approx. 85% of property value
                      </p>

                    </div>

                    <div>

                      <label className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]">
                        Approx. Eligible Home Loan
                      </label>

                      <input
                        type="text"
                        className="block h-12 w-full rounded-xl border border-[#d8ecdd] bg-white/70 px-4 text-sm font-semibold text-[#10662A]"
                        value={
                          maxLoan > 0
                            ? `₹ ${maxLoan.toLocaleString("en-IN")}`
                            : "Shown after income details"
                        }
                        readOnly
                      />


                    </div>
                  </div>
                </div>

                {panel === 1 && (
                  <div className={actionButtonsClass}>
                    <button type="button" className={primaryBtnClass} onClick={continueToPersonal}>
                      Continue
                    </button>
                  </div>
                )}

                {panel >= 2 && (
                <div id="hl-personal" className="scroll-mt-24 space-y-5 rounded-2xl border border-[#d8ecdd] bg-white p-5 md:p-6">
                  <h3 className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#10662A] text-sm font-bold text-white">2</span>
                    <span>
                      <span className="block text-[15px] font-bold text-[#1f1a2e]">About you</span>
                      <span className="block text-xs text-slate-500">Name and mobile as on your PAN card</span>
                    </span>
                  </h3>
                  {/* Row: Full Name + Aadhaar */}
                  <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="fullName"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        className={inputClass("fullName")}
                        value={form.fullName}
                        onChange={handleInputChange}
                      />
                      {errors.fullName && (
                        <p className={errorClass}>{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="aadhaar"
                      >
                        Aadhaar Number
                      </label>
                      <input
                        type="text"
                        id="aadhaar"
                        className={inputClass("aadhaar")}
                        placeholder="12-digit Aadhaar (optional)"
                        value={form.aadhaar}
                        onChange={handleInputChange}
                      />
                      {errors.aadhaar && (
                        <p className={errorClass}>{errors.aadhaar}</p>
                      )}
                    </div>
                  </div>

                  {/* Row: PAN + Email */}
                  <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="pan"
                      >
                        PAN Number
                      </label>
                      <input
                        type="text"
                        id="pan"
                        className={inputClass("pan")}
                        placeholder="Enter PAN (e.g. ABCDE1234F)"
                        value={form.pan}
                        onChange={handleInputChange}
                      />
                      {errors.pan && (
                        <p className={errorClass}>{errors.pan}</p>
                      )}
                    </div>

                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="email"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        className={inputClass("email")}
                        value={form.email}
                        onChange={handleInputChange}
                      />
                      {errors.email && (
                        <p className={errorClass}>{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Row: Mobile + Purpose */}
                  <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="mobile"
                      >
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        id="mobile"
                        className={inputClass("mobile")}
                        maxLength={10}
                        value={form.mobile}
                        onChange={handleInputChange}
                      />
                      {errors.mobile && (
                        <p className={errorClass}>{errors.mobile}</p>
                      )}
                    </div>

                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="purpose"
                      >
                        Purpose of Loan
                      </label>
                      <select
                        id="purpose"
                        className={selectClass("purpose")}
                        value={form.purpose}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Purpose</option>
                        {PURPOSES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                      {errors.purpose && <p className={errorClass}>{errors.purpose}</p>}
                    </div>
                  </div>
{/* Row: Age + CIBIL */}
<div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
  
  <div>
    <label className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]">
      Age *
    </label>
    <input
      type="number"
      id="age"
      className={inputClass("age")}
      value={form.age}
      onChange={handleInputChange}
      min={21}
      max={60}
    />
    {errors.age && (
      <p className={errorClass}>{errors.age}</p>
    )}
  </div>

  <div>
    <label className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]">
      CIBIL Score *
    </label>
    <input
      type="number"
      id="cibilScore"
      className={inputClass("cibilScore")}
      value={form.cibilScore}
      onChange={handleInputChange}
      min={300}
      max={900}
    />
    {errors.cibilScore && (
      <p className={errorClass}>{errors.cibilScore}</p>
    )}
  </div>

</div>
                  {/* Row: Loan Amount + City */}
                  {/* Eligibility Message */}
{Number(form.formMonthlyIncome) > 0 && (
  maxLoan > 0 ? (
    <p className="text-xs text-green-600 mt-1">
      ✅ Max Eligible Loan: ₹ {maxLoan.toLocaleString("en-IN")}
    </p>
  ) : (
    <p >
      
    </p>
  )
)}

{maxLoan === 0 && Number(form.formMonthlyIncome) > 0 && reasons.length > 0 && (
  <p className="text-xs text-red-500 mt-1">
    ❌ Not eligible: {reasons.join(", ")}
  </p>
)}
                  <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="loanAmount"
                      >
                        Required Loan Amount (₹) *
                      </label>

                      {/* ek hi input – manual + dropdown */}
                      <input
                        list="loanAmountOptions"
                        type="number"
                        id="loanAmount"
                        className={inputClass("loanAmount")}
                        placeholder="Enter or select amount"
                        value={form.loanAmount}
                        onChange={handleInputChange}
                        min={50000}
                        step={10000}
                      />

                      {/* dropdown list → isme options show honge */}
                      <datalist id="loanAmountOptions">
                        {loanAmountOptions.map((amount) => (
                          <option key={amount} value={amount}>
                            ₹ {amount.toLocaleString("en-IN")}
                          </option>
                        ))}
                      </datalist>



                      <p className="mt-1.5 text-[11.5px] text-slate-500">
                        EMI & tenure will be finalized by bank post sanction (15–30 years)
                      </p>

                    </div>

                    {/* City */}
                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="city"
                      >
                        Current City *
                      </label>
                     
<div className="w-full">
  <input
    list="cityOptions"
    id="city"
    className={`${inputClass("city")} w-full text-sm md:text-base`}
    placeholder="Type your city (e.g. Delhi)"
    value={form.city}
    onChange={handleInputChange}
    autoComplete="off"
  />

  <datalist id="cityOptions">
    {CITY_LIST.map((city) => (
      <option key={city} value={city} />
    ))}
  </datalist>
</div>
                      {errors.city && (
                        <p className={errorClass}>{errors.city}</p>
                      )}
                    </div>
                  </div>

                  {panel === 2 && (
                    <div className={actionButtonsClass}>
                      <button type="button" className={outlineBtnClass} onClick={() => setPanel(1)}>Back</button>
                      <button type="button" className={primaryBtnClass} onClick={continueToIncome}>Continue</button>
                    </div>
                  )}
                </div>
                )}

                {panel >= 3 && (
                <div id="hl-income" className="mt-6 scroll-mt-24 space-y-5 rounded-2xl border border-[#d8ecdd] bg-white p-5 md:p-6">
                  <h3 className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#10662A] text-sm font-bold text-white">3</span>
                    <span>
                      <span className="block text-[15px] font-bold text-[#1f1a2e]">Income &amp; work</span>
                      <span className="block text-xs text-slate-500">Used to work out the EMI you can carry</span>
                    </span>
                  </h3>
                  <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="employmentType"
                      >
                        Employment Type *
                      </label>
                      <select
                        id="employmentType"
                       className={selectClass("employmentType")}
                        value={form.employmentType}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Employment Type</option>
                        <option value="salaried">Salaried</option>
                        <option value="self-employed">Self Employed</option>
                        <option value="professional">Professional</option>
                      </select>
                      {errors.employmentType && (
                        <p className={errorClass}>
                          {errors.employmentType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="companyType"
                      >
                        Company Type *
                      </label>
                      <select
                        id="companyType"
                        className={selectClass("companyType")}
                        value={form.companyType}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Company Type</option>
                        <option value="mnc">MNC / Listed Company</option>
                        <option value="govt">Government / PSU</option>
                        <option value="pvt-ltd">Private Limited</option>
                        <option value="proprietorship">
                          Proprietorship / Others
                        </option>
                      </select>
                      {errors.companyType && (
                        <p className={errorClass}>{errors.companyType}</p>
                      )}
                    </div>
                  </div>

                  {/* Row: Net Monthly Income + Existing EMI */}
                  <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="formMonthlyIncome"
                      >
                        Net Monthly Income (₹) *
                      </label>
                      <input
                        type="number"
                        id="formMonthlyIncome"
                       className={inputClass("formMonthlyIncome")} 
                        value={form.formMonthlyIncome}
                        onChange={handleInputChange}
                      />
                      {errors.formMonthlyIncome && (
                        <p className={errorClass}>
                          {errors.formMonthlyIncome}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="existingEmi"
                      >
                        Existing Monthly EMIs (Total ₹)
                      </label>
                      <input
                        type="number"
                        id="existingEmi"
                        className={inputClass("existingEmi")}
                        value={form.existingEmi}
                        onChange={handleInputChange}
                      />
                      {errors.existingEmi && (
  <p className={errorClass}>{errors.existingEmi}</p>
)}
                    </div>
                  </div>

                  {/* Row: Work Experience */}
                  <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block text-[13px] font-semibold text-[#1f1a2e]"
                        htmlFor="workExperience"
                      >
                        Total Work Experience *
                      </label>
                      <select
                        id="workExperience"
                        className={selectClass("workExperience")}
                        value={form.workExperience}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Experience</option>
                        <option value="1-2">1 – 2 years</option>
                        <option value="2-5">2 – 5 years</option>
                        <option value="5-10">5 – 10 years</option>
                        <option value="10+">More than 10 years</option>

                      </select>
                      {errors.workExperience && (
                        <p className={errorClass}>{errors.workExperience}</p>
                      )}
                    </div>

                    <div />
                  </div>

                  <div>
                    <label className="flex items-start gap-2 text-xs text-[#390A5D]">
                      <input
                        type="checkbox"
                        id="privacyPolicy"
                        checked={form.agreePrivacy}
                        onChange={handleInputChange}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-[#10662A] focus:ring-2 focus:ring-[#10662A]"
                      />
                      <span>
                        I authorise Rupeedial and its partner banks / NBFCs to
                        contact me via call / SMS / WhatsApp / email with loan
                        offers. I have read and agree to the{" "}
                        <a
                          href="/privacy-policy"
                          className="text-[#10662A] underline-offset-2"
                        >
                          Privacy Policy
                        </a>
                        .
                      </span>
                    </label>
                    {errors.agreePrivacy && (
                      <p className={errorClass}>{errors.agreePrivacy}</p>
                    )}
                  </div>

                  {/* NEW: Decline reason block */}


                  <div className={actionButtonsClass}>
                    <button type="button" className={outlineBtnClass} onClick={() => setPanel(2)}>Back</button>
                    <button
                      type="button"
                      className={primaryBtnClass}
                      onClick={handleCheckEligibility}
                    >
                      Check Home Loan Eligibility
                    </button>
                  </div>
                </div>
                )}
              </div>
            )}

            {/* STEP 2 – COMPARE OFFERS */}

            {step === 2 && loanDetails && (

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">


                <div className="mb-4 border-b border-slate-100 pb-4">
                  <h2 className="flex items-center gap-2 text-base font-semibold text-[#390A5D] md:text-lg">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#10662A]/10 text-[#10662A] text-xs font-bold">
                      2
                    </span>
                    Compare Home Loan Offers from Top Banks
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    Based on your property value, profile and selected banks, these offers are suitable for you.
                  </p>

                </div>

                {loadingEligibility ? (
                  <div className="flex flex-col items-center justify-center py-10">
                    <div className="mb-3 h-8 w-8 animate-spin rounded-full border-4 border-[#10662A] border-t-transparent" />
                    <p className="text-sm text-[#390A5D]">
                      Fetching personalised offers from our partner banks...
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-[260px,minmax(0,1fr)] gap-4 md:gap-6 gap-4">
                    {/* FILTERS */}
                    <aside className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-800 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-semibold text-[#390A5D]">
                          Filters &amp; Sort by
                        </h3>
                        <button
                          type="button"
                          className="text-[11px] text-[#10662A]"
                          onClick={() => {
                            setSortBy("interest");
                            setInterestFilter([]);
                            setProcessingFilter([]);
                          }}

                        >
                          Clear All
                        </button>

                      </div>

                      {/* SORT BY */}
                      <div className="border-t border-slate-200 pt-3 mt-3">
                        <h4 className="text-[11px] font-semibold uppercase text-slate-500 mb-2">
                          Sort By
                        </h4>
                        <label className="mb-1 flex items-center gap-2">
                          <input
                            type="radio"
                            className="h-3 w-3"
                            checked={sortBy === "interest"}
                            onChange={() => setSortBy("interest")}
                          />
                          <span>Interest Rate – Low to High</span>
                        </label>

                        <label className="mb-1 flex items-center gap-2">
                          <input
                            type="radio"
                            className="h-3 w-3"
                            checked={sortBy === "emi"}
                            onChange={() => setSortBy("emi")}
                          />
                          <span>EMI – Low to High</span>
                        </label>

                        <label className="mb-1 flex items-center gap-2">
                          <input
                            type="radio"
                            className="h-3 w-3"
                            checked={sortBy === "processing"}
                            onChange={() => setSortBy("processing")}
                          />
                          <span>Processing Time</span>
                        </label>

                      </div>


                      {/* INTEREST RATE */}
                      <div className="border-t border-slate-200 pt-3 mt-3">
                        <h4 className="text-[11px] font-semibold uppercase text-slate-500 mb-2">
                          Interest Rate (p.a.)
                        </h4>
                       <label className="mb-1 flex items-center gap-2">
  <input
    type="checkbox"
    className="h-3 w-3"
    checked={interestFilter.includes("upto9")}
    onChange={() =>
      setInterestFilter((p) =>
        p.includes("upto9")
          ? p.filter(x => x !== "upto9")
          : [...p, "upto9"]
      )
    }
  />
  <span>Up to 9% p.a.</span>
</label>

<label className="mb-1 flex items-center gap-2">
  <input
    type="checkbox"
    className="h-3 w-3"
    checked={interestFilter.includes("9to10")}
    onChange={() =>
      setInterestFilter((p) =>
        p.includes("9to10")
          ? p.filter(x => x !== "9to10")
          : [...p, "9to10"]
      )
    }
  />
  <span>9% – 10% p.a.</span>
</label>

<label className="mb-1 flex items-center gap-2">
  <input
    type="checkbox"
    className="h-3 w-3"
    checked={interestFilter.includes("above10")}
    onChange={() =>
      setInterestFilter((p) =>
        p.includes("above10")
          ? p.filter(x => x !== "above10")
          : [...p, "above10"]
      )
    }
  />
  <span>Above 10% p.a.</span>
</label>
                      </div>

                      {/* PROCESSING TIME */}
                      <div className="border-t border-slate-200 pt-3 mt-3">
                        <h4 className="text-[11px] font-semibold uppercase text-slate-500 mb-2">
                          Processing Time
                        </h4>
                        {[
                          { label: "Instant", key: "instant" },
                          { label: "1 - 2 Days", key: "1to2" },
                          { label: "3 - 7 Days", key: "3to7" },
                        ].map((t) => (
                          <label key={t.key} className="mb-1 flex items-center gap-2">
                            <input
                              type="checkbox"
                              className="h-3 w-3"
                              checked={processingFilter.includes(t.key)}
                              onChange={() =>
                                setProcessingFilter((p) =>
                                  p.includes(t.key)
                                    ? p.filter(x => x !== t.key)
                                    : [...p, t.key]
                                )
                              }
                            />
                            <span>{t.label}</span>
                          </label>
                        ))}

                      </div>

                      {/* PROCESS TYPE */}
                      <div className="border-t border-slate-200 pt-3 mt-3">
                        <h4 className="text-[11px] font-semibold uppercase text-slate-500 mb-2">
                          Process Type
                        </h4>
                        <label className="mb-1 flex items-center gap-2">
                          <input type="checkbox" className="h-3 w-3" />
                          <span>Fully Digital Journey</span>
                        </label>
                        <label className="mb-1 flex items-center gap-2">
                          <input type="checkbox" className="h-3 w-3" />
                          <span>Assisted / Doorstep Documentation</span>
                        </label>
                      </div>
                    </aside>

                    {/* OFFERS LIST */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      {/* Top banner */}
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#E3F6EC] px-4 py-3 text-xs text-slate-800">
                        <span className="inline-flex items-center rounded-full border border-[#10662A33] bg-white px-3 py-1 text-[11px] font-semibold text-[#10662A]">
                          Get assured rewards on loan disbursal*
                        </span>
                        <div className="text-right">
                          <div>
                         Product:
<span className="font-semibold text-[#390A5D]">
  Home Loan
</span>
                          </div>
                          <div>
                            Loan Amount:{" "}
                            <span className="font-semibold text-[#390A5D]">
                              ₹{" "}
                              {loanDetails.loanAmount.toLocaleString("en-IN")}
                            </span>{" "}

                          </div>
                        </div>
                      </div>

                      {/* Cards */}
                      <div className="space-y-3">
                        {filteredOffers.map((offer) => {

                          const isSelected = selectedBanks.some((b) => b.id === offer.id);

                          return (
                           <article key={offer.id} className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 rounded-2xl border px-4 md:px-5 py-4 shadow-sm transition
${isSelected ? "border-[#10662A] bg-[#f4faf6] ring-2 ring-[#10662A]/15" : "border-slate-200 bg-white hover:border-[#10662A]"}`}>
                              {/* LEFT – BANK INFO */}
                              <div className="flex items-center gap-3 w-full md:w-[30%]">
                                <div className="flex h-10 min-w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8F7EC] px-1.5 text-[11px] font-bold text-[#10662A]">
                                  {offer.code}
                                </div>
                                <div>
                                  <div className="font-semibold text-[#390A5D]">
                                    {offer.bankName}
                                  </div>
                                  <div className="text-xs text-slate-500">
                                    Processing Time: {offer.processingTime}
                                  </div>
                                </div>
                              </div>




                              {/* INTEREST */}
                             <div className="w-full md:w-[20%]">
                                <div className="text-[11px] text-slate-500">
                                  Interest Rate (p.a.)
                                </div>
                                <div className="font-semibold text-[#10662A]">
                                  {offer.interestRate}% p.a. onwards
                                </div>
                                <div className="text-[11px] text-slate-400">
                                  APR: {offer.apr}%
                                </div>
                              </div>

                              {/* EMI */}
                              <div className="w-full md:w-[20%]">
                                <div className="text-[11px] text-slate-500">
                                 Indicative EMI (Based on age)
                                </div>


                                <div className="font-semibold text-[#10662A]">
                                  ₹ {offer.emi.toLocaleString("en-IN")}
                                </div>

                              </div>

                              {/* ACTION */}
                              <div className="w-full md:w-[20%] md:text-right">
                                <button
                                  type="button"
                                  onClick={() => handleSelectOffer(offer)}
                                  className={`rounded-full px-5 py-2 text-xs font-semibold text-white
            ${isSelected
                                      ? "bg-[#10662A]"
                                      : "bg-[#10662A]"
                                    }`}
                                >
                                  {isSelected ? "Selected" : "Select"}
                                </button>

                                <div className="mt-1 text-[11px] text-[#10662A] cursor-pointer">
                                  + View product details
                                </div>
                              </div>
                            </article>
                          );
                        })}

                      </div>

                      <div className={actionButtonsClass}>
                        <button
                          type="button"
                          className={backBtnClass}
                          onClick={handlePrev}
                        >
                          Back to Details
                        </button>
                        <button
                          type="button"
                          className={warningBtnClass}
                          onClick={() => {
                            setLoadingEligibility(true);
                            setTimeout(
                              () => setLoadingEligibility(false),
                              1500
                            );
                          }}
                        >
                          Recalculate
                        </button>
                        <button
                          type="button"
                          className={successBtnClass}
                          onClick={handleNextFromStep2}
                          disabled={!canProceed}
                        >
                          Proceed to Apply
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 3 – REVIEW & SUBMIT */}
            {step === 3 && loanDetails && (
              <div className="mt-6 rounded-[1.75rem] border border-[#d8ecdd] bg-white p-4 shadow-[0_18px_50px_rgba(16,102,42,0.07)] sm:p-6 md:p-8">
                <div className="mb-6 border-b border-[#eef5f0] pb-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#10662A]">Review &amp; submit</p>
                  <h2 className="mt-1 text-xl font-bold text-[#1f1a2e] md:text-2xl">Confirm your details</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Check once and submit. A RupeeDial home loan expert takes it from here.
                  </p>
                </div>

                <div className="mb-6 rounded-2xl border border-[#cfe6d6] bg-gradient-to-br from-[#f4faf6] to-white p-4 md:p-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h3 className="text-[15px] font-bold text-[#1f1a2e]">
                      Preferred lender{selectedBanks.length > 1 ? "s" : ""}
                    </h3>
                    <button type="button" onClick={() => setStep(2)} className="text-xs font-semibold text-[#10662A] hover:underline">
                      Change lender
                    </button>
                  </div>
                  <div className="space-y-2">
                    {selectedBanks.map((bank) => (
                      <div key={bank.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#d8ecdd] bg-white px-4 py-3">
                        <div className="font-semibold text-[#1f1a2e]">{bank.bankName}</div>
                        <div className="text-sm text-slate-600">
                          <span className="font-semibold text-[#10662A]">{bank.interestRate.toFixed(2)}%</span> · EMI ₹
                          {Math.round(bank.emi || calculateEMI(loanDetails.loanAmount, bank.interestRate, 240)).toLocaleString("en-IN")}
                          <span className="text-slate-400">/month</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    Rate and EMI are indicative. The bank confirms them after verifying income and property.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    {
                      title: "Loan",
                      panelNo: 1 as const,
                      rows: [
                        ["Loan amount", `₹ ${loanDetails.loanAmount.toLocaleString("en-IN")}`],
                        ["Property value", `₹ ${loanDetails.propertyValue.toLocaleString("en-IN")}`],
                        ["Purpose", loanDetails.purpose || "—"],
                        ["City", loanDetails.city],
                      ],
                    },
                    {
                      title: "About you",
                      panelNo: 2 as const,
                      rows: [
                        ["Name", loanDetails.fullName],
                        ["Mobile", loanDetails.mobile],
                        ["Email", loanDetails.email],
                        ["Age", loanDetails.age ? `${loanDetails.age} years` : "—"],
                        ["PAN", maskPan(loanDetails.pan)],
                        ["Aadhaar", maskAadhaar(loanDetails.aadhaar)],
                      ],
                    },
                    {
                      title: "Income",
                      panelNo: 3 as const,
                      rows: [
                        ["Employment", { salaried: "Salaried", "self-employed": "Self employed", professional: "Professional" }[loanDetails.employmentType] ?? loanDetails.employmentType],
                        ["Monthly income", `₹ ${loanDetails.formMonthlyIncome.toLocaleString("en-IN")}`],
                        ["Existing EMIs", `₹ ${loanDetails.existingEmi.toLocaleString("en-IN")}`],
                        ["CIBIL", loanDetails.cibilScore ? String(loanDetails.cibilScore) : "—"],
                        ["Experience", loanDetails.workExperience ? `${loanDetails.workExperience} years` : "—"],
                      ],
                    },
                  ].map((card) => (
                    <div key={card.title} className="rounded-2xl border border-[#e3efe6] bg-white p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <h4 className="text-sm font-bold text-[#1f1a2e]">{card.title}</h4>
                        <button
                          type="button"
                          onClick={() => {
                            setStep(1);
                            setPanel(card.panelNo);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="rounded-full border border-[#d8ecdd] px-2.5 py-0.5 text-[11px] font-semibold text-[#10662A] hover:bg-[#E8F7EC]"
                        >
                          Edit
                        </button>
                      </div>
                      <dl className="space-y-2 text-sm">
                        {card.rows.map(([label, value]) => (
                          <div key={label} className="flex items-start justify-between gap-3">
                            <dt className="text-slate-500">{label}</dt>
                            <dd className="max-w-[60%] break-all text-right font-medium text-[#1f1a2e]">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-[#e3efe6] p-4 md:p-5">
                  <h3 className="text-[15px] font-bold text-[#1f1a2e]">Documents</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Most customers share documents with the expert after the first call. Upload now only if they are handy.
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {([
                      ["later", "Expert collects them", "On WhatsApp or doorstep pickup after the call"],
                      ["now", "Upload now", "PAN, Aadhaar, income proof, bank statement, property papers"],
                    ] as const).map(([mode, title, hint]) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setDocMode(mode)}
                        aria-pressed={docMode === mode}
                        className={`rounded-xl border p-3 text-left transition ${
                          docMode === mode ? "border-[#10662A] bg-[#E8F7EC] ring-2 ring-[#10662A]/15" : "border-[#d8ecdd] hover:border-[#b9dcc2]"
                        }`}
                      >
                        <span className="block text-sm font-semibold text-[#1f1a2e]">{title}</span>
                        <span className="block text-xs text-slate-500">{hint}</span>
                      </button>
                    ))}
                  </div>

                  {docMode === "now" && (
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {([
                        ["kyc", "KYC", "PAN and Aadhaar"],
                        ["incomeProof", "Income proof", loanDetails.employmentType === "salaried" ? "3 months salary slips" : "2 years ITR"],
                        ["bankStatement", "Bank statement", "Last 6 months"],
                        ["other", "Property papers", "Agreement or allotment letter"],
                      ] as const).map(([key, title, hint]) => (
                        <label
                          key={key}
                          className="flex cursor-pointer flex-col rounded-xl border-2 border-dashed border-[#cfe6d6] bg-[#fbfdfb] p-3 text-center transition hover:border-[#10662A]"
                        >
                          <span className="text-sm font-semibold text-[#1f1a2e]">{title}</span>
                          <span className="text-[11px] text-slate-500">{hint}</span>
                          <span className="mx-auto mt-2 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#10662A] ring-1 ring-[#d8ecdd]">
                            {uploaded[key].length ? `${uploaded[key].length} file${uploaded[key].length > 1 ? "s" : ""} added` : "Choose files"}
                          </span>
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            multiple
                            className="sr-only"
                            onChange={(e) => handleFileChange(e, key)}
                          />
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                <label className="mt-6 flex items-start gap-3 rounded-xl bg-[#f7faf8] p-4 text-xs leading-relaxed text-slate-600">
                  <input
                    type="checkbox"
                    checked={agreeAppTerms}
                    onChange={(e) => setAgreeAppTerms(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#10662A] focus:ring-2 focus:ring-[#10662A]"
                  />
                  <span>
                    The details above are correct. I authorise RupeeDial and its partner banks / NBFCs to contact me about
                    this loan and to check my credit report. Final approval, amount and rate are decided by the lender. I
                    agree to the{" "}
                    <a href="/terms" className="font-semibold text-[#10662A]">Terms</a> and{" "}
                    <a href="/privacy-policy" className="font-semibold text-[#10662A]">Privacy Policy</a>.
                  </span>
                </label>

                <div className={actionButtonsClass}>
                  <button type="button" className={outlineBtnClass} onClick={() => setStep(2)}>
                    Back to offers
                  </button>
                  <button
                    type="button"
                    className={primaryBtnClass}
                    onClick={handleSubmitApplication}
                    disabled={submitting || !agreeAppTerms}
                  >
                    {submitting ? "Submitting…" : "Submit application"}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4 – SUCCESS */}
            {step === 4 && loanDetails && (
              <div className="mt-6 rounded-[1.75rem] border border-[#d8ecdd] bg-white p-5 shadow-[0_18px_50px_rgba(16,102,42,0.07)] sm:p-8">
                <div className="flex flex-col items-center text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-[#10662A] text-3xl text-white shadow-[0_10px_30px_rgba(16,102,42,0.3)]">✓</div>
                  <h2 className="mt-4 text-2xl font-bold text-[#1f1a2e]">Application received</h2>
                  <p className="mt-1 max-w-lg text-sm text-slate-500">
                    Thank you, {loanDetails.fullName.split(" ")[0]}. A RupeeDial home loan expert will call you on{" "}
                    <span className="font-semibold text-[#1f1a2e]">{loanDetails.mobile}</span> within one working day.
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#d8ecdd] bg-[#f4faf6] px-4 py-2 text-sm">
                    <span className="text-slate-500">Reference</span>
                    <span className="font-mono font-bold text-[#10662A]">{leadId}</span>
                    <button
                      type="button"
                      onClick={() => leadId && navigator.clipboard?.writeText(leadId)}
                      className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[#10662A] ring-1 ring-[#d8ecdd]"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  <div className="rounded-2xl border border-[#e3efe6] p-5">
                    <h3 className="text-[15px] font-bold text-[#1f1a2e]">What happens next</h3>
                    <ol className="mt-4 space-y-4">
                      {[
                        ["Expert call", "A specialist confirms your details. The lender decides the offer."],
                        ["Documents", "Share them on WhatsApp or schedule a doorstep pickup."],
                        ["Bank login", "Your file goes to the lender for credit, legal and valuation checks."],
                        ["Sanction", "The lender issues the sanction letter with final amount and rate."],
                        ["Disbursal", "Money is released to the seller or builder after agreement signing."],
                      ].map(([title, text], i) => (
                        <li key={title} className="flex gap-3">
                          <span
                            className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                              i === 0 ? "bg-[#10662A] text-white" : "bg-[#E8F7EC] text-[#10662A]"
                            }`}
                          >
                            {i + 1}
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-[#1f1a2e]">{title}</span>
                            <span className="block text-xs text-slate-500">{text}</span>
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="space-y-5">
                    <div className="rounded-2xl border border-[#e3efe6] p-5">
                      <h3 className="text-[15px] font-bold text-[#1f1a2e]">Keep these ready</h3>
                      <ul className="mt-3 space-y-2 text-sm text-slate-600">
                        {[
                          "PAN card and Aadhaar",
                          ...(loanDetails.employmentType === "salaried"
                            ? ["Last 3 months salary slips", "Form 16 / last 2 years", "6 months salary bank statement"]
                            : ["Last 2 years ITR with computation", "P&L and balance sheet", "12 months business bank statement"]),
                          "Sale agreement or allotment letter",
                          "Property chain documents and approved plan",
                        ].map((doc) => (
                          <li key={doc} className="flex gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10662A]" />
                            {doc}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-[#e3efe6] bg-[#f7faf8] p-5 text-sm">
                      <div className="flex justify-between gap-3">
                        <span className="text-slate-500">Loan amount</span>
                        <span className="font-semibold text-[#1f1a2e]">₹ {loanDetails.loanAmount.toLocaleString("en-IN")}</span>
                      </div>
                      {selectedBanks.map((bank) => (
                        <div key={bank.id} className="mt-2 flex justify-between gap-3">
                          <span className="text-slate-500">{bank.bankName}</span>
                          <span className="font-semibold text-[#1f1a2e]">
                            {bank.interestRate.toFixed(2)}% · ₹
                            {Math.round(bank.emi || calculateEMI(loanDetails.loanAmount, bank.interestRate, 240)).toLocaleString("en-IN")}/mo
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={actionButtonsClass}>
                  <button type="button" className={outlineBtnClass} onClick={handleDownloadApplication}>
                    Download copy
                  </button>
                  <a
                    href={`https://wa.me/917982953129?text=${encodeURIComponent(`Hi RupeeDial, my home loan reference is ${leadId}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={outlineBtnClass}
                  >
                    WhatsApp expert
                  </a>
                  <a href="/" className={primaryBtnClass}>
                    Back to home
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* INFO SECTION (desktop only) */}
        <section className="mt-12 flex justify-center border-t border-slate-200 bg-white px-4 py-10">
          <div className="w-full max-w-5xl space-y-10 text-sm sm:text-base text-[#390A5D]">

            {/* What is Home Loan */}
            <div className="text-center">
              <h2 className="mb-3 text-xl sm:text-2xl font-bold text-[#10662A]">
                What Is a Home Loan?
              </h2>
              <p className="max-w-3xl mx-auto leading-relaxed">
                A home loan is a secured financing solution where the property acts as
                collateral. Banks and NBFCs assess your income, credit profile,
                employment stability and property documents to determine eligibility,
                interest rate and tenure.
              </p>
            </div>

            {/* Product Types */}
            <div>
              <h2 className="mb-4 text-lg sm:text-xl font-semibold text-[#10662A] text-center">
                Home Loan Product Types Available on Rupeedial
              </h2>
              <ul className="max-w-4xl mx-auto space-y-3 list-disc list-inside leading-relaxed">
                <li><strong>Fresh Home Loan:</strong> For purchase or construction of a residential property.</li>
                <li><strong>Home Loan Top-Up:</strong> Additional funding over an existing home loan.</li>
                <li><strong>Balance Transfer:</strong> Shift your loan to a lender offering lower interest rates.</li>
                <li><strong>Balance Transfer with Cash-Out:</strong> Get extra funds while transferring your loan.</li>
                <li><strong>Credit Card / High-Interest Loan Takeover:</strong> Consolidate high-cost debt into a home loan.</li>
                <li><strong>Overdraft / Dropline OD:</strong> Flexible credit linked to property with interest on usage.</li>
              </ul>
            </div>

            {/* Why Rupeedial */}
            <div>
              <h2 className="mb-4 text-lg sm:text-xl font-semibold text-[#10662A] text-center">
                Why Apply Through Rupeedial?
              </h2>
              <ul className="max-w-4xl mx-auto space-y-3 list-disc list-inside leading-relaxed">
                <li>See home loan options from more than one bank or NBFC.</li>
                <li>Share your details once. A specialist follows up on the papers.</li>
                <li>The rate, charges and approval are shown on the lender’s offer.</li>
                <li>RupeeDial does not sanction the loan.</li>
              </ul>
            </div>

            {/* Documents */}
            <div>
              <h2 className="mb-4 text-lg sm:text-xl font-semibold text-[#10662A] text-center">
                Indicative Documents Required
              </h2>
              <ul className="max-w-4xl mx-auto space-y-3 list-disc list-inside leading-relaxed">
                <li>PAN & Aadhaar of applicant(s)</li>
                <li>Salary slips / ITR / income proof</li>
                <li>Last 6–12 months bank statements</li>
                <li>Address proof of applicant</li>
                <li>Property documents & agreement</li>
                <li>Existing loan documents (for BT / Cash-Out cases)</li>
              </ul>
            </div>

          </div>
        </section>

        <section className="mt-10 bg-[#F5FFF8] py-6">
          <div className="max-w-6xl mx-auto px-4">

            <h2 className="text-xl font-bold text-[#10662A] text-center mb-4">
              Frequently Asked Questions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <details className="bg-white border rounded-lg p-4">
                <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
                  What does RupeeDial do?
                </summary>
                <p className="mt-2 text-xs text-slate-600">
                  RupeeDial helps you compare and apply for loans and credit cards from
                  multiple banks & NBFCs.
                </p>
              </details>

              <details className="bg-white border rounded-lg p-4">
                <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
                  Does applying affect my credit score?
                </summary>
                <p className="mt-2 text-xs text-slate-600">
                  A lender decides whether its check is a soft or a hard enquiry. Ask the lender before you consent to a credit check.
                </p>
              </details>

              <details className="bg-white border rounded-lg p-4">
                <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
                  Is RupeeDial free to use?
                </summary>
                <p className="mt-2 text-xs text-slate-600">
                  This page is an enquiry. Any fee is charged by the lender, and only if its offer says so.
                </p>
              </details>

              <details className="bg-white border rounded-lg p-4">
                <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
                  How soon will I get a call?
                </summary>
                <p className="mt-2 text-xs text-slate-600">
                  A RupeeDial specialist calls to take the enquiry forward. The call time is not fixed.
                </p>
              </details>

            </div>
            <p className="mt-6 text-center text-xs text-slate-600">
              RupeeDial is a facilitator. It is not a bank or an NBFC, and it does not sanction home loans. Related pages:{" "}
              <a className="font-semibold text-[#10662A]" href="/lap-loan">Loan Against Property</a>,{" "}
              <a className="font-semibold text-[#10662A]" href="/personal-loan">Personal Loan</a>,{" "}
              <a className="font-semibold text-[#10662A]" href="/check-eligibility">Check Eligibility</a>.
            </p>
          </div>
        </section>

      </main>
    </div>
  );
};

export default HomeLoanPage;
