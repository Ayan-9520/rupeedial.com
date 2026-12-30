import React, { useMemo, useState, useEffect } from "react";
import { apiUrl } from "../config/api";

import { LoanQuickForm, submitQuickLead, type LoanQuickValues } from "../components/LoanQuickForm";
import { LoanHeroCopy } from "../components/LoanHeroCopy";
import { usePageMeta } from "../hooks/usePageMeta";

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
}

interface LoanDetails {

  fullName: string;
  email: string;
  mobile: string;
  loanAmount: number;
  city: string;
  employmentType: string;
 propertyValue: number;
  formMonthlyIncome: number;
  existingEmi: number;
  companyType: string;
  workExperience: string;
  purpose?: string;
  aadhaar?: string;
  pan?: string;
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
  // 🟢 PUBLIC + PRIVATE BANKS
  {
    id: "sbi",
    bankName: "State Bank of India",
    code: "SBI",
    processingTime: "7 – 12 Days",
    interestRate: 9.15,
    emi: 0,
    apr: 9.6,
  },
  {
    id: "pnb",
    bankName: "Punjab National Bank",
    code: "PNB",
    processingTime: "7 – 12 Days",
    interestRate: 9.10,
    emi: 0,
    apr: 9.6,
  },
  {
    id: "bob",
    bankName: "Bank of Baroda",
    code: "BOB",
    processingTime: "6 – 10 Days",
    interestRate: 9.05,
    emi: 0,
    apr: 9.5,
  },
  {
    id: "icici",
    bankName: "ICICI Bank",
    code: "ICICI",
    processingTime: "5 – 10 Days",
    interestRate: 9.35,
    emi: 0,
    apr: 9.8,
  },
  {
    id: "hdfc",
    bankName: "HDFC Bank",
    code: "HDFC",
    processingTime: "5 – 8 Days",
    interestRate: 9.25,
    emi: 0,
    apr: 9.7,
  },
  {
    id: "axis",
    bankName: "Axis Bank",
    code: "AXIS",
    processingTime: "6 – 9 Days",
    interestRate: 9.40,
    emi: 0,
    apr: 10.0,
  },

  // 🟡 HOUSING FINANCE
  {
    id: "lic",
    bankName: "LIC Housing Finance",
    code: "LIC",
    processingTime: "7 – 12 Days",
    interestRate: 9.20,
    emi: 0,
    apr: 9.6,
  },

  // 🔴 NBFC (High approval, higher rates)
  {
    id: "bajaj",
    bankName: "Bajaj Finserv",
    code: "BAJAJ",
    processingTime: "24 – 48 Hours",
    interestRate: 10.75,
    emi: 0,
    apr: 11.5,
  },
  {
    id: "tata",
    bankName: "Tata Capital",
    code: "TATA",
    processingTime: "2 – 5 Days",
    interestRate: 10.50,
    emi: 0,
    apr: 11.0,
  },
  {
    id: "iifl",
    bankName: "IIFL Finance",
    code: "IIFL",
    processingTime: "24 – 48 Hours",
    interestRate: 11.00,
    emi: 0,
    apr: 12.0,
  },
  {
    id: "aditya",
    bankName: "Aditya Birla Finance",
    code: "ABFL",
    processingTime: "2 – 5 Days",
    interestRate: 10.75,
    emi: 0,
    apr: 11.5,
  },
];

const CITY_LIST = [
  // Metro Cities
  "Delhi",
  "Mumbai",
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Pune",
  "Kolkata",
  "Ahmedabad",

  // NCR & Nearby
  "Noida",
  "Gurgaon",
  "Ghaziabad",
  "Faridabad",

  // North India
  "Chandigarh",
  "Jaipur",
  "Lucknow",
  "Kanpur",
  "Varanasi",
  "Agra",
  "Dehradun",
  "Amritsar",
  "Ludhiana",
  "Jalandhar",
  "Shimla",

  // West India
  "Surat",
  "Vadodara",
  "Rajkot",
  "Nashik",
  "Nagpur",
  "Thane",
  "Navi Mumbai",
  "Aurangabad",
  "Indore",
  "Bhopal",
  "Udaipur",
  "Jodhpur",

  // South India
  "Coimbatore",
  "Madurai",
  "Salem",
  "Trichy",
  "Kochi",
  "Trivandrum",
  "Kozhikode",
  "Mangalore",
  "Mysore",
  "Vijayawada",
  "Visakhapatnam",
  "Warangal",

  // East India
  "Patna",
  "Ranchi",
  "Jamshedpur",
  "Bhubaneswar",
  "Cuttack",
  "Durgapur",
  "Asansol",
  "Siliguri",
  "Guwahati",
  "Shillong",

  // Other Important Cities
  "Meerut",
  "Bareilly",
  "Aligarh",
  "Moradabad",
  "Gwalior",
  "Jabalpur",
  "Raipur",
  "Bilaspur",
  "Panaji",
  "Pondicherry",
  "Imphal",
  "Aizawl",
  "Itanagar",
  "Gangtok",
  "Port Blair"
];

const PURPOSES = [
  "Business Expansion",
  "Working Capital",
  "Debt Consolidation",
  "Education",
  "Medical Emergency",
  "Wedding",
  "Personal Needs",
  "Balance Transfer of Existing LAP"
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
const PROPERTY_LOAN_PERCENT = 0.70;

// Logger setup
const logger = {
  info: (message: string) => console.log(`[INFO] ${new Date().toISOString()} - ${message}`),
};
const calculateEMI = (P: number, rate: number, tenure: number) => {
  if (!P || !rate || !tenure) return 0;

  const monthlyRate = rate / 12 / 100;

  return Math.round(
    (P * monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
    (Math.pow(1 + monthlyRate, tenure) - 1)
  );
};
const getDays = (text: string) => {
  const nums = text.match(/\d+/g)?.map(Number) || [];
  return nums.length ? Math.min(...nums) : 999;
};
const LapLoanPage: React.FC = () => {
  const [showFilters, setShowFilters] = useState(false);
  usePageMeta(
    "Loan Against Property Online – Check Eligibility & Apply | RupeeDial",
    "Explore a loan against residential or commercial property. RupeeDial helps you apply. The lender decides the share of property value, the rate and the approval.",
    "/lap-loan"
  );
  useEffect(() => {
  if (showFilters) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }
}, [showFilters]);


  const [step, setStep] = useState<Step>(1);
  const [lapPart, setLapPart] = useState<1 | 2 | 3>(1);
  const [docMode, setDocMode] = useState<"later" | "now">("later");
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
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loanDetails, setLoanDetails] = useState<LoanDetails | null>(null);
const [selectedBanks, setSelectedBanks] = useState<Offer[]>([]);
const primaryBank = selectedBanks[0] || null;
const updateLoanDetails = <K extends keyof LoanDetails>(
  key: K,
  value: LoanDetails[K]
) => {
  setLoanDetails((prev) =>
    prev ? { ...prev, [key]: value } : prev
  );
};

const selectedRate = primaryBank?.interestRate ?? 0;




const [interestFilter, setInterestFilter] = useState<string[]>([]);
const [processingFilter, setProcessingFilter] = useState<string[]>([]);


  const [canProceed, setCanProceed] = useState(false);
  const [agreeAppTerms, setAgreeAppTerms] = useState(false);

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
  

  const progressWidth = useMemo(() => `${(step / 4) * 100}%`, [step]);
const maxLoan = useMemo(() => {
  const propertyValue = Number(form.propertyValue || 0);
  if (!propertyValue) return 0;

  return Math.floor(propertyValue * PROPERTY_LOAN_PERCENT);
}, [form.propertyValue]);

 

const filteredOffers = useMemo(() => {
  // ✅ EMI calculation
 let list = offers.map((o) => {
  const tenure = 240;
  const effectiveRate = o.interestRate;

  const emi = calculateEMI(
    Number(form.loanAmount || 0),
    effectiveRate,
    tenure
  );

  return { ...o, emi };
});

// ✅ Interest filter yahan lagao
if (interestFilter.includes("upto11")) {
  list = list.filter((o) => o.interestRate <= 11);
}

if (interestFilter.includes("11to13")) {
  list = list.filter(
    (o) => o.interestRate > 11 && o.interestRate <= 13
  );
}

if (interestFilter.includes("above13")) {
  list = list.filter((o) => o.interestRate > 13);
}

if (processingFilter.includes("instant")) {
  list = list.filter((o) => getDays(o.processingTime) <= 2);
}

if (processingFilter.includes("1to2")) {
  list = list.filter((o) => {
    const d = getDays(o.processingTime);
    return d >= 1 && d <= 2;
  });
}

if (processingFilter.includes("3to7")) {
  list = list.filter((o) => {
    const d = getDays(o.processingTime);
    return d >= 3 && d <= 7;
  });
}
if (sortBy === "interest") {
  list.sort((a, b) => a.interestRate - b.interestRate);
}

if (sortBy === "emi") {
  list.sort((a, b) => a.emi - b.emi);
}

if (sortBy === "processing") {
  list.sort((a, b) => a.processingTime.localeCompare(b.processingTime));
}
const income = Number(form.formMonthlyIncome || 0);
const existingEmi = Number(form.existingEmi || 0);

const maxAllowedEmi = income * 0.6 - existingEmi;

if (maxAllowedEmi <= 0) {
  return [];
}

  // ✅ EMI filter
  list = list.filter((o) => o.emi <= maxAllowedEmi);

  return list;
}, [
  form.loanAmount,
  form.formMonthlyIncome,
  form.existingEmi,
  interestFilter,
  processingFilter,
  sortBy
]);

 
  // ---------- UI helper classes ----------
const optionalFields = ["aadhaar", "pan"];

const getInputClass = (field: string) =>
  `mt-1 block w-full rounded-md px-3 py-2 text-sm shadow-sm border focus:outline-none focus:ring-2 transition
  ${
    optionalFields.includes(field)
      ? "border-slate-300 bg-white focus:ring-[#10662A]" // ❌ no red ever
      : errors[field]
      ? "border-red-500 bg-red-50 focus:ring-red-500"
      : "border-slate-300 bg-white focus:ring-[#10662A]"
  }`;
const getSelectClass = (field: string) =>
  `mt-1 block w-full rounded-md border px-3 py-2 text-sm bg-white shadow-sm focus:outline-none focus:ring-2
  ${
    errors[field]
      ? "border-red-500 focus:ring-red-500"
      : "border-slate-300 focus:ring-[#10662A]"
  }`;
  const errorClass = "mt-1 text-xs text-red-500";

  const primaryBtnClass =
    "inline-flex items-center justify-center rounded-lg bg-[#10662A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed";
  const successBtnClass =
    "inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed";
  const warningBtnClass =
    "inline-flex items-center justify-center rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-black shadow-sm transition";
  const backBtnClass =
    "inline-flex items-center justify-center rounded-lg bg-slate-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition";
  const outlineBtnClass =
    "inline-flex items-center justify-center rounded-lg border border-[#10662A] px-5 py-3 text-sm font-semibold text-[#10662A] transition";

  const actionButtonsClass =
    "mt-6 flex flex-wrap items-center justify-center gap-3";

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

  const propertyValueNum = Number(form.propertyValue || 0);

if (!form.propertyValue || propertyValueNum < 1000000) {
  newErrors.propertyValue =
    "Minimum property value must be ₹10,00,000";
}
if (form.existingEmi === "")
  newErrors.existingEmi = "Please enter EMI amount";

if (Number(form.existingEmi) < 0)
  newErrors.existingEmi = "Invalid EMI amount";
if (!form.purpose)
  newErrors.purpose = "Please select purpose of loan";

    if (!form.fullName.trim())
      newErrors.fullName = "Please enter your full name";

    if (!form.email.trim() || !emailRegex.test(form.email))
      newErrors.email = "Please enter a valid email address";

    if (!form.mobile.trim() || form.mobile.length !== 10)
      newErrors.mobile = "Please enter a valid 10-digit mobile number";

    const loanAmountNum = Number(form.loanAmount || 0);
    if (!form.loanAmount || loanAmountNum <= 0)
      newErrors.loanAmount = "Please enter required loan amount";
if (loanAmountNum > maxLoan) {
  newErrors.loanAmount = `Max eligible is ₹${maxLoan.toLocaleString("en-IN")}`;
}
    if (!form.city) newErrors.city = "Please select your city";

    if (!form.employmentType)
      newErrors.employmentType = "Please select employment type";

   

    const formIncome = Number(form.formMonthlyIncome || 0);
    if (!form.formMonthlyIncome || formIncome < 15000)
      newErrors.formMonthlyIncome =
        "Please enter your monthly income (minimum ₹15,000).";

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

  const continueLap = (target: 2 | 3) => {
    const next: Record<string, string> = {};
    if (lapPart === 1) {
      const propertyValueNum = Number(form.propertyValue || 0);
      if (!form.propertyValue || propertyValueNum < 1000000) next.propertyValue = "Minimum property value must be ₹10,00,000";
      const loanAmountNum = Number(form.loanAmount || 0);
      if (!loanAmountNum) next.loanAmount = "Please enter required loan amount";
      else if (maxLoan > 0 && loanAmountNum > maxLoan) next.loanAmount = `Max eligible is ₹${maxLoan.toLocaleString("en-IN")}`;
      if (!form.city) next.city = "Please select your city";
    }
    if (lapPart === 2) {
      if (!form.fullName.trim()) next.fullName = "Please enter your full name";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email address";
      if (!/^[6-9]\d{9}$/.test(form.mobile)) next.mobile = "Please enter a valid 10-digit mobile number";
      if (!form.purpose) next.purpose = "Please select purpose of loan";
      if (form.aadhaar && !/^\d{12}$/.test(form.aadhaar)) next.aadhaar = "Aadhaar must be 12 digits";
      if (form.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/i.test(form.pan)) next.pan = "Please enter a valid PAN (e.g. ABCDE1234F)";
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setLapPart(target);
      document.getElementById("pl-wizard")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCheckEligibility = () => {
    // reset old decline message


    const isValid = validateStep1();
    const loanAmountNum = Number(form.loanAmount || 0);
    const existingEmiNum = Number(form.existingEmi || 0);

    const formIncome = Number(form.formMonthlyIncome || 0);
    

    if (!isValid) {
      const amount = loanAmountNum;
      if (amount > maxLoan && maxLoan > 0) {
        alert(
          `Based on your entered property value, your approximate loan against property eligibility is ₹${maxLoan.toLocaleString("en-IN")}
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
     
      formMonthlyIncome: formIncome,
      existingEmi: existingEmiNum,
      companyType: form.companyType,
      workExperience: form.workExperience,
      propertyValue: Number(form.propertyValue || 0),
      purpose: form.purpose || undefined,
      aadhaar: form.aadhaar ? form.aadhaar.trim() : undefined,
      pan: form.pan ? form.pan.trim().toUpperCase() : undefined,
    };

    setLoanDetails(details);
    setSelectedBanks([]);
    setCanProceed(false);
    setStep(2);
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
      const leadId = await submitQuickLead("lap-loan/apply", {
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
      logger.info(`Submitting LAP loan application for user ${loanDetails?.fullName}`);
      const formData = new FormData();

      // JSON fields - backend expects these exact keys
   
      formData.append("loanDetails", JSON.stringify(loanDetails));
     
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

      
     

      // Files
    if (docMode === "now") {
    uploaded.kyc.forEach((file) => formData.append("kyc[]", file));
uploaded.incomeProof.forEach((file) => formData.append("incomeProof[]", file));
uploaded.bankStatement.forEach((file) => formData.append("bankStatement[]", file));
uploaded.other.forEach((file) => formData.append("other[]", file));
    }

      const res = await fetch(
  apiUrl("lap-loan/apply"),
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
        json = raw ? (JSON.parse(raw) as BackendResponse) : null;
      } catch {
        // Agar JSON parse fail ho, to raw text show karo
        throw new Error("Server returned an invalid response. Please try again.");
      }

      if (!res.ok || !json || json.success === false || !json.leadId) {
        throw new Error(json?.message || "Something went wrong");
      }

      setLeadId(json.leadId);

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
    const files = e.target.files ? Array.from(e.target.files) : [];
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
🟢 Rupeedial - Loan Against Property Application  
────────────────────────────────────────────

📌 Application Details
• Application ID: ${leadId || "-"}
• Bank: ${primaryBank ? primaryBank.bankName : "—"}

• Loan Amount: ₹ ${loanDetails.loanAmount.toLocaleString("en-IN")}
• Interest Rate: ${selectedRate}% p.a
Tenure: Up to 15 years (bank dependent)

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

  // ---------- JSX ----------
  return (
    <div className="w-full">
      {/* HERO SECTION – PERSONAL LOAN */}
      <section className="w-full bg-[#F5FFF8] border-b border-emerald-50">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-8 md:flex-row md:gap-10 md:py-12">
          {/* LEFT */}
          <div className="min-w-0 flex-1">
            <LoanHeroCopy
              badge="Loan Against Property"
              title="Loan Against Property Online – Compare & Apply"
              description="Raise a higher amount against a residential or commercial property for business, education or a personal need."
              points={[
                "Residential and commercial property",
                "You keep using the property",
                "Banks and NBFCs on one form",
                "A specialist calls for the property papers",
              ]}
              chips={["The lender sets the rate", "The lender sets the property share", "Call time is not fixed"]}
              notes={{
                credit: "A lender decides whether its credit check affects your score.",
                call: "A specialist calls after you apply. The time is not fixed.",
              }}
            />
          </div>
          <div className="w-full h-fit w-full max-w-[440px] shrink-0 self-start md:w-[440px]">
            <LoanQuickForm
              eyebrow="Loan against property"
              title="Apply for a loan against property"
              extraLabel="Property"
              extraOptions={[{ value: "Residential property", label: "Residential property" }, { value: "Commercial property", label: "Commercial property" }]}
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
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
                <div className="mb-4 border-b border-slate-100 pb-4">
                  <h2 className="flex items-center gap-2 text-base font-semibold text-[#390A5D] md:text-lg">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#10662A]/10 text-[#10662A] text-xs font-bold">
                      1
                    </span>
                    Part {lapPart} of 3 · {lapPart === 1 ? "Property and amount" : lapPart === 2 ? "About you" : "Income"}
                  </h2>
                </div>

                {lapPart === 1 && (
                <div className="mb-6 rounded-2xl border border-[#d8ecdd] bg-[#f4faf6] p-4 md:p-5">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#390A5D]">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm text-[#10662A] text-xs font-bold">
                    LAP
                    </span>
                    Loan Against Property Eligibility &amp; Product Type
                  </h3>
                  <div className="grid gap-4 md:grid-cols-3">
               <div>
  <label className="text-xs font-semibold text-[#390A5D]">
    Property Value (₹) *
  </label>
  <input
    type="number"
    id="propertyValue"
    className={getInputClass("propertyValue")}
    value={form.propertyValue}
    onChange={handleInputChange}
  />
  <p className="mt-1 text-[11px] text-[#390A5D]">
  Minimum property value: ₹10,00,000
</p>
{errors.propertyValue && (
  <p className={errorClass}>{errors.propertyValue}</p>
)}

</div>


                    <div>
                      <label className="text-xs font-semibold text-[#390A5D]">
                        Eligible Loan % of Property

                      </label>
<input
  type="text"
  className={`${getInputClass("propertyValue")} bg-slate-100`}
value="Lender decides the share"
  readOnly
/>




<p className="mt-1 text-[11px] text-[#390A5D]">
  This form uses an estimate. The lender sets the share of property value.
</p>

                    </div>

                    <div>
                     
                    <label className="text-xs font-semibold text-[#390A5D]">
  Approx. Eligible Loan Against Property
</label>

<input
  type="text"
  className={`${getInputClass("maxLoan")} bg-slate-100`}
  value={
    maxLoan > 0
      ? `₹ ${maxLoan.toLocaleString("en-IN")}`
      : "Enter property value"
  }
  readOnly
/>


                    </div>
                  </div>
                </div>

                )}

                {/* Main form */}
                <div className="space-y-4">
                  {lapPart === 2 && (
                  <>
                  {/* Row: Full Name + Aadhaar */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="fullName"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        className={getInputClass("fullName")}
                        value={form.fullName}
                        onChange={handleInputChange}
                      />
                      {errors.fullName && (
                        <p className={errorClass}>{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="aadhaar"
                      >
                        Aadhaar Number
                      </label>
                      <input
                        type="text"
                        id="aadhaar"
                        className={getInputClass("aadhaar")}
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="pan"
                      >
                        PAN Number
                      </label>
                      <input
                        type="text"
                        id="pan"
                        className={getInputClass("pan")}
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
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="email"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                       className={getInputClass("email")}
                        value={form.email}
                        onChange={handleInputChange}
                      />
                      {errors.email && (
                        <p className={errorClass}>{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Row: Mobile + Purpose */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="mobile"
                      >
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        id="mobile"
                        className={getInputClass("mobile")}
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
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="purpose"
                      >
                        Purpose of Loan
                      </label>
                      <select
                        id="purpose"
                        className={getSelectClass("purpose")}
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
  {errors.purpose && (
  <p className={errorClass}>{errors.purpose}</p>
)}
                    </div>
                  </div>

                  <div className="flex justify-between border-t border-[#eef6f0] pt-4">
                    <button type="button" className={outlineBtnClass} onClick={() => setLapPart(1)}>Back</button>
                    <button type="button" className={primaryBtnClass} onClick={() => continueLap(3)}>Continue</button>
                  </div>
                  </>
                  )}

                  {lapPart === 1 && (
                  <>
                  {/* Row: Loan Amount + City */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="loanAmount"
                      >
                        Required Loan Amount (₹) *
                      </label>

                      {/* ek hi input – manual + dropdown */}
                      <input
                        list="loanAmountOptions"
                        type="number"
                        id="loanAmount"
                       className={getInputClass("loanAmount")}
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

                     

                    <p className="mt-1 text-[11px] text-[#390A5D]">
  EMI & tenure will be finalized by bank post sanction (15–30 years)
</p>

                    </div>

                    {/* City */}
                    <div>
                      
                      <div>
  <label
    className="text-xs font-semibold text-[#390A5D]"
    htmlFor="city"
  >
    Current City *
  </label>

  {/* INPUT + SEARCH */}
  <input
    type="text"
    id="city"
    list="cityList"
    className={getInputClass("city")}
    placeholder="Type or select your city"
    value={form.city}
    onChange={handleInputChange}
  />

  {/* SUGGESTION LIST */}
  <datalist id="cityList">
    {CITY_LIST.map((c) => (
      <option key={c} value={c} />
    ))}
  </datalist>

  {errors.city && (
    <p className={errorClass}>{errors.city}</p>
  )}
</div>
                     
                    </div>
                  </div>

                  <div className="flex justify-end border-t border-[#eef6f0] pt-4">
                    <button type="button" className={primaryBtnClass} onClick={() => continueLap(2)}>Continue</button>
                  </div>
                  </>
                  )}

                  {lapPart === 3 && (
                  <>
                  {/* Row: Employment Type + Company Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="employmentType"
                      >
                        Employment Type *
                      </label>
                      <select
                        id="employmentType"
                       className={getSelectClass("employmentType")}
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
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="companyType"
                      >
                        Company Type *
                      </label>
                      <select
                        id="companyType"
                        className={getSelectClass("companyType")}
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="formMonthlyIncome"
                      >
                        Net Monthly Income (₹) *
                      </label>
                      <input
                        type="number"
                        id="formMonthlyIncome"
                        className={getInputClass("formMonthlyIncome")}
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
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="existingEmi"
                      >
                        Existing Monthly EMIs (Total ₹)
                      </label>
                      <input
                        type="number"
                        id="existingEmi"
                        className={getInputClass("existingEmi")}
                        value={form.existingEmi}
                        onChange={handleInputChange}
                      />
                      {errors.existingEmi && (
  <p className={errorClass}>{errors.existingEmi}</p>
)}
                    </div>
                  </div>

                  {/* Row: Work Experience */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="workExperience"
                      >
                        Total Work Experience *
                      </label>
                      <select
                        id="workExperience"
                        className={getSelectClass("workExperience")}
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
                    <button
                      type="button"
                      className={primaryBtnClass}
                      onClick={handleCheckEligibility}
                    >
                      Check Loan Against Property Eligibility
                    </button>
                  </div>
                  </>
                  )}
                </div>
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
                    Compare Loan Against Property Offers from Top Banks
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
                  <>
  <button
  onClick={() => setShowFilters(true)}
  className="md:hidden w-full bg-[#10662A] text-white py-2 rounded mb-3"
>
  Filters
</button>
                  <div className="grid gap-4 grid-cols-1 md:grid-cols-[260px,1fr]">
{showFilters && (
  <div
    className="fixed inset-0 bg-black/40 z-40 md:hidden"
    onClick={(e) => {
      if (e.target === e.currentTarget) {
        setShowFilters(false);
      }
    }}
  />
)}
                    {/* FILTERS */}
                  <aside
                  
 className={`
  ${showFilters ? "translate-x-0" : "-translate-x-full"} 
  transition-transform duration-300
  md:translate-x-0
  fixed md:static
  top-0 left-0
  w-[80%] md:w-auto
  h-full md:h-auto
  bg-white z-50
  p-4
`}
>
  <div className="md:hidden flex justify-between mb-3">
  <h3 className="font-semibold text-[#390A5D]">Filters</h3>
  <button onClick={() => setShowFilters(false)}>✕</button>
</div>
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
  checked={interestFilter.includes("upto11")}
  onChange={() =>
    setInterestFilter((p) =>
      p.includes("upto11") ? p.filter(x => x !== "upto11") : [...p, "upto11"]
    )
  }
/>

                          <span>Up to 11% p.a.</span>
                        </label>
                        <label className="mb-1 flex items-center gap-2">
                          <input
  type="checkbox"
  className="h-3 w-3"
  checked={interestFilter.includes("11to13")}
  onChange={() =>
    setInterestFilter((p) =>
      p.includes("11to13") ? p.filter(x => x !== "11to13") : [...p, "11to13"]
    )
  }
/>

                          <span>11% – 13% p.a.</span>
                        </label>
                        <label className="mb-1 flex items-center gap-2">
                         <input
  type="checkbox"
  className="h-3 w-3"
  checked={interestFilter.includes("above13")}
  onChange={() =>
    setInterestFilter((p) =>
      p.includes("above13") ? p.filter(x => x !== "above13") : [...p, "above13"]
    )
  }
/>

                          <span>Above 13% p.a.</span>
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
                            Product:{" "}
                            <span className="font-semibold text-[#390A5D]">
                              Loan Against Property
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
                     {filteredOffers.length === 0 && (
                       <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                         No lender fits this EMI at the current amount. Go back and lower the loan amount or existing EMIs, or talk to a RupeeDial expert.
                       </div>
                     )}
                     {filteredOffers.map((offer) => {

  const isSelected = selectedBanks.some((b) => b.id === offer.id);

  return (
 <article
  key={offer.id}
  className={`grid gap-4 rounded-xl border bg-white p-4 shadow-sm
  grid-cols-1 sm:grid-cols-2 md:grid-cols-4 items-center
  ${
    isSelected
      ? "border-[#10662A]"
      : "border-slate-200 hover:border-[#10662A]"
  }`}
>
      {/* LEFT – BANK INFO */}
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 font-bold text-purple-700">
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
      <div>
        <div className="text-[11px] text-slate-500">
          Interest Rate (p.a.)
        </div>
        <div className="font-semibold text-[#10662A]">
          {offer.interestRate}% onwards
        </div>
        <div className="text-[11px] text-slate-400">
          APR: {offer.apr}%
        </div>
      </div>

      {/* EMI */}
      <div>
        <div className="text-[11px] text-slate-500">
  Indicative EMI (30 yrs)
</div>


        <div className="font-semibold text-[#10662A]">
          ₹ {offer.emi.toLocaleString("en-IN")}
        </div>
        
      </div>

      {/* ACTION */}
      <div className="text-left md:text-right">
        <button
          type="button"
          onClick={() => handleSelectOffer(offer)}
          className={`rounded-full px-5 py-2 text-xs font-semibold text-white
  ${
    isSelected ? "bg-green-700" : "bg-[#10662A]"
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
                  </>
                )}
              </div>
            )}

            {/* STEP 3 – APPLICATION FORM (with Document Upload) */}
            {step === 3 && loanDetails && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
                <div className="mb-4 border-b border-slate-100 pb-4">
                  
                  <h2 className="flex items-center gap-2 text-base font-semibold text-[#390A5D] md:text-lg">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#10662A]/10 text-[#10662A] text-xs font-bold">
                      3
                    </span>
                    Complete Your LAP Application
                  </h2>
                </div>

                <div className="mb-5 rounded-xl border border-[#CDEEDB] bg-[#F3FFF7] px-4 py-3">
                  <h3 className="text-sm font-semibold text-[#390A5D]">
                    Selected Bank &amp; Product
                  </h3>
                 <div className="mt-2 space-y-2">
  <div className="text-xs font-semibold text-[#390A5D]">
    Selected Banks
  </div>

  {selectedBanks.map((bank) => (
    <div
      key={bank.id}
      className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
    >
      <div>
        <div className="font-semibold text-[#10662A]">
          {bank.bankName}
        </div>
        <div className="text-[11px] text-slate-500">
          Interest: {bank.interestRate}% | EMI: ₹{" "}
          {Math.round(bank.emi || calculateEMI(loanDetails.loanAmount, bank.interestRate, 240)).toLocaleString("en-IN")}
        </div>
      </div>

      <span className="rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">
        Selected
      </span>
    </div>
  ))}
</div>

                  <p className="mt-1 text-xs text-slate-700">
                    Loan Amount: ₹ {loanDetails.loanAmount.toLocaleString("en-IN")}. Interest and EMI are indicative until a lender confirms.

                  </p>
                </div>

                <details className="rounded-2xl border border-[#e3efe6] p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-[#10662A]">Review property, income and contact</summary>
                <h3 className="mb-3 mt-4 text-sm font-semibold text-[#390A5D]">
                  Personal &amp; Employment Information
                </h3>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
  <label className="text-xs font-semibold text-slate-700">
    Full Name
  </label>
 <input
  type="text"
  className={getInputClass("fullName")}
  value={loanDetails.fullName}
  onChange={(e) =>
    updateLoanDetails("fullName", e.target.value)
  }
/>

</div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Email Address
                    </label>
                    <input
  type="email"
 className={getInputClass("email")}
  value={loanDetails.email}
  onChange={(e) =>
    updateLoanDetails("email", e.target.value)
  }
/>

                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Mobile Number
                    </label>
                   <input
  type="tel"
 className={getInputClass("mobile")}
  value={loanDetails.mobile}
  maxLength={10}
  onChange={(e) =>
    updateLoanDetails(
      "mobile",
      e.target.value.replace(/\D/g, "").slice(0, 10)
    )
  }
/>

                  </div>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Total Existing EMIs (₹)
                    </label>
                   <input
  type="number"
className={getInputClass("existingEmi")}
  value={loanDetails.existingEmi}
  onChange={(e) =>
    updateLoanDetails("existingEmi", Number(e.target.value || 0))
  }
/>

                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Net Monthly Income (₹)
                    </label>
                    <input
  type="number"
 className={getInputClass("formMonthlyIncome")}
  value={loanDetails.formMonthlyIncome}
  onChange={(e) =>
    updateLoanDetails("formMonthlyIncome", Number(e.target.value || 0))
  }
/>

                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Employment Type
                    </label>
                    <select
  className={getSelectClass("employmentType")}
  value={loanDetails.employmentType}
  onChange={(e) =>
    updateLoanDetails("employmentType", e.target.value)
  }
>

                      <option value="salaried">Salaried</option>
                      <option value="self-employed">Self Employed</option>
                      <option value="professional">Professional</option>
                    </select>
                  </div>
                </div>

                

                {/* KYC & details */}
               
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Company Type
                    </label>
                    <input
                      type="text"
                      className={`${getInputClass("CompanyType")} bg-slate-100`}
                      value={loanDetails.companyType}
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      City
                    </label>
                    <select
  className={getSelectClass("city")}
  value={loanDetails.city}
  onChange={(e) =>
    updateLoanDetails("city", e.target.value)
  }
>

                      <option value="">Select City</option>
                      {CITY_LIST.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
  

  
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      PAN (masked)
                    </label>
                    <input
                      type="text"
                      className={`${getInputClass("pan")} bg-slate-100`}
                      value={maskPan(loanDetails.pan)}
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Aadhaar (masked)
                    </label>
                    <input
                      type="text"
                      className={`${getInputClass("aadhaar")} bg-slate-100`}
                      value={maskAadhaar(loanDetails.aadhaar)}
                      readOnly
                    />
                  </div>
                </div>

              </details>
              <div className="mt-6 rounded-2xl border border-[#e3efe6] p-4">
  <h3 className="text-[15px] font-bold text-[#1f1a2e]">Documents</h3>
  <p className="mt-1 text-xs text-slate-500">Property papers and income proof are usually collected after the call.</p>
  <div className="mt-3 grid gap-2 sm:grid-cols-2">
    <button type="button" aria-pressed={docMode === "later"} onClick={() => setDocMode("later")} className={`rounded-2xl border p-3 text-left text-sm ${docMode === "later" ? "border-[#10662A] bg-[#E8F7EC]" : "border-[#d8ecdd]"}`}>Expert collects them</button>
    <button type="button" aria-pressed={docMode === "now"} onClick={() => setDocMode("now")} className={`rounded-2xl border p-3 text-left text-sm ${docMode === "now" ? "border-[#10662A] bg-[#E8F7EC]" : "border-[#d8ecdd]"}`}>Upload now</button>
  </div>
  {docMode === "now" && (
  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">

    {/* KYC Documents */}
    <div>
      <div className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white/80 px-3 py-6 text-center text-xs text-slate-700">
        <span className="mb-2 text-sm font-bold text-[#10662A]">
          KYC Documents
        </span>
        <p className="mb-1 text-[11px]">
          Upload PAN / Aadhaar copies (PDF / JPG / PNG)
        </p>
<input
  name="kyc[]"
  type="file"
  accept=".pdf,.jpg,.jpeg,.png"
  multiple
  onChange={(e) => handleFileChange(e, "kyc")}
/>


        <div className="mt-2 text-[11px] text-slate-600">
          {uploaded.kyc.length > 0
            ? `${uploaded.kyc.length} file(s): ${uploaded.kyc
                .map((f) => f.name)
                .join(", ")}`
            : "No files selected"}
        </div>
      </div>
    </div>

     {/* Property Documents */}
<div>
  <div className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white/80 px-3 py-6 text-center text-xs text-slate-700">
    <span className="mb-2 text-sm font-bold text-[#10662A]">
      Property Documents
    </span>
    <p className="mb-1 text-[11px]">
      (Sale Deed / Registry / Property Tax Receipt)
    </p>
    <input
      name="propertyDocs[]"
      type="file"
      accept=".pdf,.jpg,.jpeg,.png"
      multiple
      onChange={(e) => handleFileChange(e, "other")}
    />
    <div className="mt-2 text-[11px] text-slate-600">
      {uploaded.other.length > 0
        ? `${uploaded.other.length} file(s): ${uploaded.other
            .map((f) => f.name)
            .join(", ")}`
        : "No files selected"}
    </div>
  </div>
</div>


    {/* Income Proof */}
    <div>
      <div className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white/80 px-3 py-6 text-center text-xs text-slate-700">
        <span className="mb-2 text-sm font-bold text-[#10662A]">
          Income Proof
        </span>
        <p className="mb-1 text-[11px]">
          Salary slips (Salaried) / ITR (Self-employed)
        </p>

        <input
          name="incomeProof[]"
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          multiple
          onChange={(e) => handleFileChange(e, "incomeProof")}
          className="mt-2 w-full text-[10px]"
        />

        <div className="mt-2 text-[11px] text-slate-600">
          {uploaded.incomeProof.length > 0
            ? `${uploaded.incomeProof.length} file(s): ${uploaded.incomeProof
                .map((f) => f.name)
                .join(", ")}`
            : "No files selected"}
        </div>
      </div>
    </div>


      
      

                    {/* Bank Statement */}
                    <div>
                      <div className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white/80 px-3 py-6 text-center text-xs text-slate-700">
                        <span className="mb-2 text-sm font-bold text-[#10662A]">
                          Bank Statement
                        </span>
                        <p className="mb-1 text-[11px]">
                          Last 6 months bank statement (PDF)
                        </p>
                        <input
  name="bankStatement[]"
  type="file"
  accept=".pdf,.jpg,.jpeg,.png"
  multiple
  onChange={(e) => handleFileChange(e, "bankStatement")}
/>

                        <div className="mt-2 text-[11px] text-slate-600">
                          {uploaded.bankStatement.length > 0
                            ? `${uploaded.bankStatement.length} file(s): ${uploaded.bankStatement
                                .map((f) => f.name)
                                .join(", ")}`
                            : "No files selected"}
                        </div>
                      </div>
                    </div>

                    
                  
                  </div>
                )}
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Loan Purpose
                    </label>
                    <input
                      type="text"
                      className={`${getInputClass("purpose")} bg-slate-100`}
                      value={loanDetails.purpose || "—"}
                      readOnly
                    />
                  </div>
                  <div>
                    
                  </div>
                </div>

                <div className="mt-4">
                  <label className="flex items-start gap-2 text-xs text-slate-700">
                    <input
                      type="checkbox"
                      checked={agreeAppTerms}
                      onChange={(e) => setAgreeAppTerms(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#10662A] focus:ring-2 focus:ring-[#10662A]"
                    />
                    <span>
                      I confirm that all the details provided above are true and
                      correct. I understand that final approval, loan amount and
                      interest rate are at the sole discretion of the bank /
                      NBFC after verification and credit checks. I agree to the{" "}
                      <a
                        href="/terms"
                        className="text-[#10662A] underline-offset-2"
                      >
                        Terms &amp; Conditions
                      </a>{" "}
                      and{" "}
                      <a
                        href="/privacy-policy"
                        className="text-[#10662A] underline-offset-2"
                      >
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>
                </div>

                <div className={actionButtonsClass}>
                  <button
                    type="button"
                    className={backBtnClass}
                    onClick={handlePrev}
                  >
                    Back to Offers
                  </button>
                  <button
                    type="button"
                    className={successBtnClass}
                    onClick={handleSubmitApplication}
                    disabled={submitting}
                  >
                    {submitting
                      ? "Submitting..."
                      : "Submit Loan Against Property Application"}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4 – SUCCESS */}
            {step === 4 && loanDetails && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
                <div className="mb-4 border-b border-slate-100 pb-4">
                  <h2 className="flex items-center gap-2 text-base font-semibold text-[#390A5D] md:text-lg">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                      4
                    </span>
                    LAP Application Submitted 
                  </h2>
                </div>

                <div className="flex flex-col items-center py-6">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                    <span className="text-3xl text-emerald-600">✓</span>
                  </div>
                  <h2 className="mb-2 text-xl font-semibold text-emerald-700">
                    Thank You!
                  </h2><div className="mb-6 max-w-xl text-center text-sm text-slate-700">
  <span>
    Your {" "}
   <span className="font-semibold text-emerald-700">
  Loan Against Property
</span>
{" "}
    is saved with RupeeDial. A specialist will call you. This form does not send the file to the bank. Preferred lenders: 
  </span>

  <div className="mt-2 space-y-1">
    {selectedBanks.map((bank) => (
      <div key={bank.id} className="flex justify-between text-sm">
        <span className="font-medium text-emerald-700">
          {bank.bankName}
        </span>
        <span>
          ₹ {Math.round(bank.emi || calculateEMI(loanDetails.loanAmount, bank.interestRate, 240)).toLocaleString("en-IN")} @ {bank.interestRate}% indicative
        </span>
      </div>
    ))}
  </div>

  <div className="mt-2">
    Final rate and EMI are confirmed only after verification.
  </div>
</div>


                  <div className="mb-6 w-full max-w-2xl">
                    <div className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50 px-4 py-3 text-left text-xs text-emerald-900">
                      <h3 className="mb-2 text-sm font-semibold">
                        What happens next?
                      </h3>
                      <ul className="list-disc space-y-1 pl-5">
                        <li>
                         Your application will undergo property verification, legal check and valuation.

                        </li>
                        <li>
                          You may receive a verification call / SMS / email from
                          the bank or Rupeedial team.
                        </li>
                        <li>
                          Post verification, the final loan amount, interest
                          rate and EMI will be confirmed.
                        </li>
                        <li>
                          In case of Balance Transfer or BT Cash Out, your
                          existing lender details and foreclosure letter will be
                          required.
                        </li>
                        <li>
                          Rupeedial will remain your single point of contact for
                          any clarification or assistance on this application.
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="mb-6 w-full max-w-md">
                    <div className="rounded-xl border border-emerald-500 bg-white px-4 py-3 text-xs text-slate-800 shadow-sm">
                      <h3 className="mb-2 text-sm font-semibold text-emerald-700">
                        Application Snapshot
                      </h3>
                      <div className="space-y-1">
                        <div className="flex justify-between">
                          <span className="font-medium">
                            Application ID:
                          </span>
                          <span>{leadId || "—"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">Bank:</span>
                         <div className="space-y-1">
  {selectedBanks.map((bank) => (
    <div key={bank.id} className="flex justify-between">
      <span className="font-medium">{bank.bankName}</span>
      <span>
        ₹ {Math.round(bank.emi || calculateEMI(loanDetails.loanAmount, bank.interestRate, 240)).toLocaleString("en-IN")} @ {bank.interestRate}% indicative
      </span>
    </div>
  ))}
</div>

                        </div>
                       
                        <div className="flex justify-between">
                          <span className="font-medium">Loan Amount:</span>
                          <span>
                            ₹{" "}
                            {loanDetails.loanAmount.toLocaleString("en-IN")}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">Interest Rate:</span>
                         <span>
  {selectedBanks.length > 1
    ? "Multiple rates (bank dependent)"
    : `${selectedRate}% (indicative)`}
</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={actionButtonsClass}>
                    <button
                      type="button"
                      className={primaryBtnClass}
                      onClick={handleDownloadApplication}
                    >
                      Download Application Copy
                    </button>
                    <button
                      type="button"
                      className={outlineBtnClass}
                      onClick={() => {
                        window.location.href = "/";
                      }}
                    >
                      Back to Home
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* INFO SECTION (desktop only) */}
{/* INFO SECTION – LOAN AGAINST PROPERTY */}
<section className="border-t border-slate-200 bg-white py-10">
  <div className="mx-auto max-w-6xl px-4 sm:px-6">
    <div className="space-y-10 text-sm sm:text-base text-[#390A5D]">

      {/* What is LAP */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
          What Is a Loan Against Property (LAP)?
        </h2>
        <p className="leading-relaxed">
          A Loan Against Property (LAP) is a secured loan where you pledge your
          residential or commercial property as collateral to avail a
          high-value loan at comparatively lower interest rates. Banks and
          NBFCs assess your income stability, credit profile, existing
          liabilities and property value to determine eligibility, tenure and
          applicable interest rate.
        </p>
      </div>

      {/* LAP Product Options */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
          Loan Against Property Options Available on Rupeedial
        </h2>
        <ul className="list-disc pl-5 space-y-3 leading-relaxed">
          <li>
            <strong>Fresh Loan Against Property:</strong> Ideal for business
            expansion, education, medical expenses or other large financial
            requirements using owned property.
          </li>
          <li>
            <strong>Loan Against Property Top-Up:</strong> Additional funding
            over and above your existing LAP based on repayment track record
            and property value.
          </li>
          <li>
            <strong>Balance Transfer of LAP:</strong> Transfer your existing
            LAP to another lender to reduce interest rate, EMI or improve loan
            terms.
          </li>
          <li>
            <strong>Balance Transfer with Cash-Out:</strong> Shift your LAP to
            a new bank/NBFC and receive extra funds over the outstanding loan
            amount.
          </li>
          <li>
            <strong>Overdraft / Dropline OD Against Property:</strong> Flexible
            credit facility where interest is charged only on the utilised
            amount.
          </li>
        </ul>
      </div>

      {/* Why Rupeedial */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
          Why Apply for LAP Through Rupeedial?
        </h2>
        <ul className="list-disc pl-5 space-y-3 leading-relaxed">
          <li>
            <strong>Compare multiple lenders:</strong> Access offers from
            leading banks and NBFCs at one place.
          </li>
          <li>
            <strong>Share of property value:</strong> Lenders set their own share of the property value. This page does not promise 70%.
          </li>
          <li>
            <strong>Transparent comparison:</strong> View indicative EMIs,
            interest rates, APR and processing timelines upfront.
          </li>
          <li>
            <strong>End-to-end assistance:</strong> Dedicated Rupeedial experts
            assist you from eligibility check to disbursal.
          </li>
          <li>
            <strong>Digital & assisted journey:</strong> Upload documents
            online with optional doorstep support.
          </li>
        </ul>
      </div>

      {/* Documents */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
          Indicative Documents Required for LAP
        </h2>
        <ul className="list-disc pl-5 space-y-3 leading-relaxed">
          <li>PAN & Aadhaar of applicant(s)</li>
          <li>Income proof – salary slips / ITR / financials</li>
          <li>Last 6–12 months bank statements</li>
          <li>
            Property documents – sale deed, registry, tax receipt or allotment
            letter
          </li>
          <li>
            Existing loan documents (for balance transfer / top-up cases)
          </li>
        </ul>
      </div>

    </div>
  </div>
</section>

<section className="mt-10 bg-[#F5FFF8] py-6">
  <div className="max-w-6xl mx-auto px-4">

    <h2 className="text-xl font-bold text-[#10662A] text-center mb-4">
      Loan Against Property – FAQs
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          What is Loan Against Property (LAP)?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          LAP is a secured loan where you pledge your residential or commercial
          property. The rate and amount are decided by the lender.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          How much loan can I get against my property?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          The share of market value is set by the lender. It is not a fixed 70% on this page.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          Can LAP be used for business or personal needs?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          Yes. LAP can be used for business expansion, education, medical or
          other personal requirements.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          Is property possession retained by the owner?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          Yes. You continue to use the property while repaying the loan.
        </p>
      </details>

    </div>
    <p className="mt-6 text-center text-xs text-slate-600">
      RupeeDial is a facilitator. It is not a bank or an NBFC, and it does not sanction a loan against property. Related pages:{" "}
      <a className="font-semibold text-[#10662A]" href="/home-loan">Home Loan</a>,{" "}
      <a className="font-semibold text-[#10662A]" href="/business-loan">Business Loan</a>,{" "}
      <a className="font-semibold text-[#10662A]" href="/expert">Talk to an Expert</a>.
    </p>
  </div>
</section>
      </main>
    </div>
  );
};

export default LapLoanPage;
