import React, { useMemo, useState, useEffect } from "react";
import { apiUrl } from "../config/api";
import { LoanQuickForm, submitQuickLead, type LoanQuickValues } from "../components/LoanQuickForm";
import { LoanHeroCopy } from "../components/LoanHeroCopy";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  Car,
  CreditCard,
  CheckCheck,
  Calculator,
  ArrowRight,
} from "lucide-react";
const indicativeEmi = (principal: number, annualRate: number, months = 60) => {
  if (!principal || principal <= 0 || !annualRate || months <= 0) return 0;
  const r = annualRate / 12 / 100;
  const pow = Math.pow(1 + r, months);
  return Math.round((principal * r * pow) / (pow - 1));
};

type Step = 1 | 2 | 3 | 4;

interface Step1Form {
  fullName: string;
  email: string;
  mobile: string;

  carPrice: string;
  carBrand: string;
  carSegment: string;
  carType: string;

  loanAmount: string;
  city: string;
  employmentType: string;
  formMonthlyIncome: string;
  existingEmi: string;
  companyType: string;
  workExperience: string;

  aadhaar: string;
  pan: string;
  agreePrivacy: boolean;
}

interface LoanDetails {
  fullName: string;
  email: string;
  mobile: string;

  carPrice: number;
  carBrand: string;
  carSegment: string;
  carType: string;

  loanAmount: number;
  city: string;
  employmentType: string;
  formMonthlyIncome: number;
  existingEmi: number;
  companyType: string;
  workExperience: string;

  aadhaar?: string;
  pan?: string;
  purpose?: string;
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
  {
    id: "hdfc",
    bankName: "HDFC Bank",
    code: "H",
    processingTime: "5 – 7 Days",
    interestRate: 8.75,
    emi: 8000,
    apr: 9.2,
  },
  {
    id: "sbi",
    bankName: "State Bank of India",
    code: "S",
    processingTime: "7 – 10 Days",
    interestRate: 8.6,
    emi: 7900,
    apr: 9.0,
  },
  {
    id: "icici",
    bankName: "ICICI Bank",
    code: "I",
    processingTime: "5 – 7 Days",
    interestRate: 8.9,
    emi: 8050,
    apr: 9.3,
  },
  {
    id: "axis",
    bankName: "Axis Bank",
    code: "A",
    processingTime: "6 – 8 Days",
    interestRate: 9.0,
    emi: 8100,
    apr: 9.4,
  },
  {
    id: "kotak",
    bankName: "Kotak Mahindra Bank",
    code: "K",
    processingTime: "5 – 7 Days",
    interestRate: 8.7,
    emi: 7950,
    apr: 9.1,
  },
  {
    id: "pnb",
    bankName: "Punjab National Bank",
    code: "P",
    processingTime: "7 – 10 Days",
    interestRate: 8.8,
    emi: 8000,
    apr: 9.2,
  },
  {
    id: "bob",
    bankName: "Bank of Baroda",
    code: "B",
    processingTime: "6 – 9 Days",
    interestRate: 8.65,
    emi: 7920,
    apr: 9.05,
  },
  {
    id: "union",
    bankName: "Union Bank of India",
    code: "U",
    processingTime: "7 – 10 Days",
    interestRate: 8.7,
    emi: 7950,
    apr: 9.1,
  },
  {
    id: "canara",
    bankName: "Canara Bank",
    code: "C",
    processingTime: "6 – 9 Days",
    interestRate: 8.6,
    emi: 7900,
    apr: 9.0,
  },
  {
    id: "indusind",
    bankName: "IndusInd Bank",
    code: "IN",
    processingTime: "5 – 7 Days",
    interestRate: 9.1,
    emi: 8150,
    apr: 9.5,
  },
  {
    id: "yes",
    bankName: "Yes Bank",
    code: "Y",
    processingTime: "5 – 8 Days",
    interestRate: 9.25,
    emi: 8200,
    apr: 9.6,
  },
  {
    id: "federal",
    bankName: "Federal Bank",
    code: "F",
    processingTime: "6 – 8 Days",
    interestRate: 8.85,
    emi: 8050,
    apr: 9.3,
  },

  // 🔥 NBFCs (VERY IMPORTANT – real market)
  {
    id: "bajaj",
    bankName: "Bajaj Finserv",
    code: "BF",
    processingTime: "2 – 4 Days",
    interestRate: 9.5,
    emi: 8300,
    apr: 9.9,
  },
  {
    id: "tata",
    bankName: "Tata Capital",
    code: "TC",
    processingTime: "3 – 5 Days",
    interestRate: 9.2,
    emi: 8200,
    apr: 9.6,
  },
  {
    id: "mahindra",
    bankName: "Mahindra Finance",
    code: "MF",
    processingTime: "3 – 6 Days",
    interestRate: 9.8,
    emi: 8400,
    apr: 10.2,
  },
  {
    id: "shriram",
    bankName: "Shriram Finance",
    code: "SF",
    processingTime: "3 – 5 Days",
    interestRate: 10.2,
    emi: 8600,
    apr: 10.6,
  },
  {
    id: "hero",
    bankName: "Hero FinCorp",
    code: "HF",
    processingTime: "3 – 5 Days",
    interestRate: 10.5,
    emi: 8700,
    apr: 10.9,
  },
  {
    id: "cholamandalam",
    bankName: "Cholamandalam Finance",
    code: "CF",
    processingTime: "4 – 6 Days",
    interestRate: 9.7,
    emi: 8350,
    apr: 10.1,
  },
  {
    id: "sundaram",
    bankName: "Sundaram Finance",
    code: "SFN",
    processingTime: "5 – 7 Days",
    interestRate: 9.6,
    emi: 8300,
    apr: 10.0,
  },
];

const CAR_BRANDS = {
  "Maruti Suzuki": ["Swift", "Baleno", "WagonR", "Brezza", "Dzire", "Ertiga"],
  "Hyundai": ["i10", "i20", "Creta", "Venue", "Verna"],
  "Tata": ["Nexon", "Punch", "Harrier", "Safari", "Tiago"],
  "Mahindra": ["Scorpio", "Thar", "XUV700", "Bolero"],
  "Kia": ["Seltos", "Sonet", "Carens"],
  "Toyota": ["Innova", "Fortuner", "Glanza", "Hyryder"],
  "Honda": ["City", "Amaze"],
  
  // 🔥 Mid segment popular
  "Renault": ["Kwid", "Triber", "Kiger"],
  "Nissan": ["Magnite"],
  "Skoda": ["Slavia", "Kushaq"],
  "Volkswagen": ["Virtus", "Taigun"],
  
  // 🔥 Premium (optional but useful)
  "MG": ["Hector", "Astor", "Comet"],
  "BMW": ["X1", "X5"],
  "Mercedes": ["C-Class", "E-Class"],
  "Audi": ["A4", "Q3"]
};



interface BackendResponse {
  success: boolean;
  message?: string;
  leadId?: string;
}

const CAR_RULES = {
  new: {
    ltv: 0.85,
    rate: 9.0,
  },
  "used-lt3": {
    ltv: 0.75,
    rate: 10.5,
  },
  "used-3-7": {
    ltv: 0.65,
    rate: 12.0,
  },
} as const;

const AutoLoanPage: React.FC = () => {
  usePageMeta(
    "Car Loan Online – Check Eligibility & Apply | RupeeDial",
    "Explore a car loan for a new or used car. RupeeDial helps you apply to a lender. The lender decides the rate, down payment and approval.",
    "/auto-loan"
  );

  const [sortBy, setSortBy] = useState<"interest" | "emi" | "processing">("interest");
  const [interestFilter, setInterestFilter] = useState<string[]>([]);
  const [processingFilter, setProcessingFilter] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);



  const actionButtonsClass = "mt-6 flex flex-col sm:flex-row gap-3 sm:justify-between";
  const backBtnClass =
    "rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold";
  const successBtnClass =
    "rounded-lg bg-[#10662A] px-5 py-2 text-sm font-semibold text-white";
  const warningBtnClass =
    "rounded-lg bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700";

  const [step, setStep] = useState<Step>(1);
  const [autoPart, setAutoPart] = useState<1 | 2 | 3>(1);
  const [docMode, setDocMode] = useState<"later" | "now">("later");
  const [agreeAppTerms, setAgreeAppTerms] = useState(false);




  const [loadingEligibility, setLoadingEligibility] = useState(false);

  const [form, setForm] = useState<Step1Form>({

    fullName: "",
    email: "",
    mobile: "",
    carPrice: "",
    carBrand: "",
    carSegment: "",
    carType: "",
    loanAmount: "",
    city: "",
    employmentType: "",
    formMonthlyIncome: "",
    existingEmi: "0",
    companyType: "",
    workExperience: "",
    aadhaar: "",
    pan: "",
    agreePrivacy: false,
  });



  const [errors, setErrors] = useState<Record<string, string>>({});


  const [loanDetails, setLoanDetails] = useState<LoanDetails | null>(null);
  const [selectedBanks, setSelectedBanks] = useState<Offer[]>([]);
  const primaryBank = selectedBanks[0] || null;
  const canProceed = selectedBanks.length > 0;
  // const selectedBank = primaryBank?.bankName || "—";
  // const selectedEmi = primaryBank?.emi ?? 0;

  // const canProceedFromStep2 = selectedBanks.length > 0;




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

  const selectedRate = primaryBank?.interestRate ?? 0;

  const maxLoan = useMemo(() => {
    const price = Number(form.carPrice || 0);
    const rule = CAR_RULES[form.carType as keyof typeof CAR_RULES];

    if (!price || !rule) return 0;
    return Math.floor(price * rule.ltv);
  }, [form.carPrice, form.carType]);



  const filteredOffers = useMemo(() => {
    let list = [...offers];

    if (interestFilter.length) {
      list = list.filter((o) => {
        if (interestFilter.includes("upto11")) return o.interestRate <= 11;
        if (interestFilter.includes("11to13"))
          return o.interestRate > 11 && o.interestRate <= 13;
        if (interestFilter.includes("above13")) return o.interestRate > 13;
        return true;
      });
    }

    if (processingFilter.length) {
      list = list.filter((o) => {
        if (processingFilter.includes("instant"))
          return o.processingTime.toLowerCase().includes("instant");
        if (processingFilter.includes("1to2")) {
  return ["1", "2"].some((d) =>
    o.processingTime.includes(d)
  );
}
   
if (processingFilter.includes("3to7")) {
  return ["3", "4", "5", "6", "7"].some((d) =>
    o.processingTime.includes(d)
  );
}
        return true;
      });
    }

    if (sortBy === "interest") list.sort((a, b) => a.interestRate - b.interestRate);
    if (sortBy === "emi") list.sort((a, b) => a.emi - b.emi);
    if (sortBy === "processing")
      list.sort((a, b) => a.processingTime.localeCompare(b.processingTime));

    return list;
  }, [interestFilter, processingFilter, sortBy]);

  const adjustedOffers = useMemo(() => {
    const rule = CAR_RULES[form.carType as keyof typeof CAR_RULES];
    if (!rule || !loanDetails) return filteredOffers;

    return filteredOffers.map((o) => {
      const finalRate = o.interestRate + (rule.rate - 9);

      const r = finalRate / 12 / 100;
     const tenureMap = {
  new: 84,
  "used-lt3": 60,
  "used-3-7": 48,
};

const n = tenureMap[form.carType as keyof typeof tenureMap] || 60;
      const loan = loanDetails.loanAmount;

if (!loan || loan <= 0 || r === 0) return o;



const emi = Math.round(
  (loan * r * Math.pow(1 + r, n)) /
  (Math.pow(1 + r, n) - 1)
);
      return {
        ...o,
        interestRate: Number(finalRate.toFixed(2)),
        emi,
      };
    });
  }, [filteredOffers, form.carType, loanDetails]);




  useEffect(() => {
    if (maxLoan >= 200000) {
      const validAmounts = [
        200000,
        300000,
        500000,
        700000,
        1000000,
        1500000,
        2000000,
        2500000,
        3000000,
      ].filter((amt) => amt <= maxLoan);

     setForm((prev) => ({
  ...prev,
  loanAmount: prev.loanAmount || String(validAmounts[0] || "")
}));
    } else {
      setForm((prev) => ({
        ...prev,
        loanAmount: "",
      }));
    }
  }, [maxLoan]);



  const goToPrevStep = () => {
    if (step > 1) setStep((step - 1) as Step);
  };
  const goToNextStep = () => {
    if (step === 2 && selectedBanks.length === 0) {
      alert("Please select a bank offer to continue");
      return;
    }
    if (step === 3 && !loanDetails) {
      alert("Missing loan details. Please start again.");
      setStep(1);
      return;
    }

    if (step < 4) setStep((step + 1) as Step);
  };



  const handleSelectOffer = (offer: Offer) => {
  setSelectedBanks([offer]);
};

  // ---------- UI helper classes ----------
const inputClass =
  "mt-1 block w-full rounded-md border px-3 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2";

const selectClass =
  "relative z-10 mt-1 block w-full rounded-md border px-3 py-2.5 text-sm bg-white shadow-sm focus:outline-none focus:ring-2";


  // ---------- Handlers ----------
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const name = target.name;
    const value = target.value;

    // Car price validation
    if (name === "carPrice") {
      const price = Number(value);
      setErrors((prev) => ({
        ...prev,
        carPrice:
          price < 200000 ? "Minimum car price must be ₹2,00,000" : "",
      }));
    }

    // Checkbox
    if (target instanceof HTMLInputElement && target.type === "checkbox") {
      setForm((prev) => ({ ...prev, agreePrivacy: target.checked }));
      return;
    }

    // Aadhaar
    if (name === "aadhaar") {
      setForm((prev) => ({
        ...prev,
        aadhaar: value.replace(/\D/g, "").slice(0, 12),
      }));
      return;
    }

    // PAN
    if (name === "pan") {
      setForm((prev) => ({
        ...prev,
        pan: value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10),
      }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };


  const validateStep1 = (): boolean => {

    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/i;
    
    const aadhaarRegex = /^\d{12}$/;

    if (!form.carPrice || Number(form.carPrice) < 200000) {
      newErrors.carPrice = "Minimum car price must be ₹2,00,000";
    }

    if (!form.carBrand) newErrors.carBrand = "Please select car brand";
    if (!form.carSegment) newErrors.carSegment = "Please select car model";
    if (!form.carType) newErrors.carType = "Please select car type";

    if (!form.fullName.trim())
      newErrors.fullName = "Please enter your full name";

    if (!form.email.trim() || !emailRegex.test(form.email))
      newErrors.email = "Please enter a valid email address";

    if (!form.mobile.trim() || !/^[6-9]\d{9}$/.test(form.mobile))
      newErrors.mobile = "Please enter a valid 10-digit mobile number";

    const loanAmountNum = Number(form.loanAmount || 0);
    if (!form.loanAmount || loanAmountNum <= 0)
      newErrors.loanAmount = "Please enter required loan amount";
    else if (maxLoan > 0 && loanAmountNum > maxLoan)
      newErrors.loanAmount = `Maximum loan for this car is ₹${maxLoan.toLocaleString("en-IN")}`;

    if (form.existingEmi !== "" && Number(form.existingEmi) < 0)
      newErrors.existingEmi = "EMI cannot be negative";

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

  const advanceAuto = () => {
    const next: Record<string, string> = {};
    if (autoPart === 1) {
      if (!form.carType) next.carType = "Please select car type";
      if (!form.carBrand) next.carBrand = "Please select car brand";
      if (!form.carSegment) next.carSegment = "Please select car model";
      if (!form.carPrice || Number(form.carPrice) < 200000) next.carPrice = "Minimum car price must be ₹2,00,000";
    }
    if (autoPart === 2) {
      if (!form.fullName.trim()) next.fullName = "Please enter your full name";
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email address";
      if (!form.mobile.trim() || !/^[6-9]\d{9}$/.test(form.mobile)) next.mobile = "Please enter a valid 10-digit mobile number";
      const loanAmountNum = Number(form.loanAmount || 0);
      if (!loanAmountNum) next.loanAmount = "Please enter required loan amount";
      else if (maxLoan > 0 && loanAmountNum > maxLoan) next.loanAmount = `Maximum loan for this car is ₹${maxLoan.toLocaleString("en-IN")}`;
      if (form.aadhaar && !/^\d{12}$/.test(form.aadhaar)) next.aadhaar = "Aadhaar must be 12 digits";
      if (form.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/i.test(form.pan)) next.pan = "Please enter a valid PAN (e.g. ABCDE1234F)";
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setAutoPart((part) => (part === 1 ? 2 : 3));
      document.getElementById("car-wizard")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCheckEligibility = (e?: React.FormEvent) => {
    e?.preventDefault();

    const isValid = validateStep1();
    const loanAmountNum = Number(form.loanAmount || 0);

    if (!isValid) {
      const amount = loanAmountNum;
      if (amount > maxLoan && maxLoan > 0) {
        alert(
          `Based on your entered car value, your approximate car loan eligibility is ₹${maxLoan.toLocaleString("en-IN")}.
\n\nYou have entered a higher loan amount of ₹${amount.toLocaleString(
            "en-IN"
          )}.\n\nPlease reduce the loan amount within your indicative eligibility and try again.`
        );
      } else {
        alert("Please fill all required fields correctly.");
      }
      return;
    }

    const details: LoanDetails = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      mobile: form.mobile.trim(),
      carPrice: Number(form.carPrice),
      carBrand: form.carBrand,
      carSegment: form.carSegment,
      carType: form.carType,
      loanAmount: Number(form.loanAmount),
      city: form.city,
      employmentType: form.employmentType,
      formMonthlyIncome: Number(form.formMonthlyIncome),
      existingEmi: Number(form.existingEmi),
      companyType: form.companyType,
      workExperience: form.workExperience,
      aadhaar: form.aadhaar || undefined,
      pan: form.pan || undefined,
      purpose: "Car Purchase",
    };

    setLoanDetails(details);

    // STEP 2 PE JAO
    setStep(2);

    // STEP-2 INTERNAL STATE RESET
    setLoadingEligibility(true);


    // FAKE API DELAY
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
      const leadId = await submitQuickLead("auto-loan/apply", {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        mobile: values.mobile,
        carPrice: loanAmountNum,
        carType: values.extra || "New car",
        loanAmount: loanAmountNum,
        city: values.city.trim(),
        employmentType: values.employmentType,
        formMonthlyIncome: income,
        monthlyIncome: income,
        existingEmi: Number(values.existingEmi || 0),
        purpose: values.purpose,
      });
      setQuickDone(leadId);
    } catch (err) {
      setQuickNote(err instanceof Error ? err.message : "Could not submit");
    } finally {
      setQuickBusy(false);
    }
  };







  const handleSubmitApplication = async (): Promise<void> => {

   if (!agreeAppTerms) {
  alert("Please accept Terms & Conditions");
  return;
}
if (!loanDetails) {
  alert("Loan details missing. Please restart.");
  setSubmitting(false);
  return;
}

setSubmitting(true);


    try {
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




      if (docMode === "now") {
      uploaded.kyc.forEach((file) => formData.append("kyc[]", file));
      uploaded.incomeProof.forEach((file) => formData.append("incomeProof[]", file));
      uploaded.bankStatement.forEach((file) => formData.append("bankStatement[]", file));
      uploaded.other.forEach((file) => formData.append("other[]", file));
      }

      const res = await fetch(
        apiUrl("auto-loan/apply"),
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
const CITY_LIST = [
  "Delhi",
  "Mumbai",
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Pune",
  "Kolkata",
  "Ahmedabad",
];

  const updateLoanDetails = (
    key: keyof LoanDetails,
    value: LoanDetails[keyof LoanDetails]
  ) => {

    setLoanDetails((prev) =>
      prev ? { ...prev, [key]: value } : prev
    );
  };

  const handleFileChange = (

    e: React.ChangeEvent<HTMLInputElement>,
    key: "kyc" | "incomeProof" | "bankStatement" | "other"
  ) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    setUploaded((prev) => ({ ...prev, [key]: files }));
  };





  const handleDownloadApplication = () => {
    if (!loanDetails) {
      alert("Application details not available.");
      return;
    }

    const content = `
🟢 Rupeedial - Car Loan Application  
────────────────────────────────────────────

📌 Application Details
• Application ID: ${leadId || "-"}
• Bank: ${primaryBank ? primaryBank.bankName : "—"}

• Loan Amount: ₹ ${loanDetails.loanAmount.toLocaleString("en-IN")}
• Interest Rate: ${selectedRate}% p.a
Tenure: As per bank policy (12–84 months)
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
  const stepClass = (s: Step) =>
    step === s
      ? "border-[#10662A] text-[#10662A]"
      : "border-slate-300 text-slate-400";

  const stepIconColor = (s: Step) =>
    step === s ? "text-[#10662A]" : "text-slate-400";
  const progress = (step / 4) * 100;
  // ---------- JSX ----------
  return (
    <div className="w-full overflow-x-hidden">
      {/* HERO SECTION – PERSONAL LOAN */}
      <section className="w-full bg-[#F5FFF8] border-b border-emerald-50 pb-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-8 md:flex-row md:gap-10 md:py-12">
          {/* LEFT */}
          <div className="min-w-0 flex-1">
            <LoanHeroCopy
              badge="Car Loan"
              title="Car Loan Online – Compare & Apply"
              description="Finance a new or used car from banks and NBFCs. Share a few details and a specialist matches the lender."
              points={[
                "New and used cars",
                "Salaried and self-employed applicants",
                "Banks and NBFCs on one form",
                "A specialist calls for the car and income papers",
              ]}
              chips={["The lender sets the rate", "The lender decides any credit check", "Approval time is not fixed"]}
              notes={{
                credit: "A lender decides whether its credit check affects your score.",
                call: "A specialist calls after you apply. The time is not fixed.",
              }}
            />
          </div>
          <div className="w-full h-fit w-full max-w-[440px] shrink-0 self-start md:w-[440px]">
            <LoanQuickForm
              eyebrow="Car loan"
              title="Apply for a car loan"
              extraLabel="Car"
              extraOptions={[{ value: "New car", label: "New car" }, { value: "Used car", label: "Used car" }]}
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
        <section id="car-wizard" className="pb-12">
          <div className="mx-auto max-w-6xl px-4">
            {/* Step indicators */}
            {false && <div className="w-full rounded-2xl bg-white shadow-md border border-[#d8efe6] p-4 md:p-6 space-y-6">

              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
                <div
                  className={`w-full min-h-[48px] flex flex-col sm:flex-row items-center justify-center text-[10px] sm:text-xs text-[11px] sm:text-xs font-semibold border text-center px-2 ${stepClass(
                    1
                  )}`}
                >

                  <Car className={`w-5 h-5 mr-2 ${stepIconColor(1)}`} />
                  <span>Car &amp; Loan Details</span>
                </div>
                <div className={`w-full min-h-[48px] flex flex-col sm:flex-row items-center justify-center text-[10px] sm:text-xs text-[11px] sm:text-xs font-semibold border text-center px-2 ${stepClass(2)}`}>
                  <Calculator className={`w-4 h-4 mr-1 ${stepIconColor(2)}`} />
                  <span>Compare Offers</span>
                </div>


                <div
                  className={`w-full min-h-[48px] flex flex-col sm:flex-row items-center justify-center text-[10px] sm:text-xs text-[11px] sm:text-xs font-semibold border text-center px-2 ${stepClass(
                    3
                  )}`}
                >

                  <CreditCard className={`w-5 h-5 mr-2 ${stepIconColor(3)}`} />
                  <span>Choose Best Offer</span>
                </div>
                <div
                  className={`w-full min-h-[48px] flex flex-col sm:flex-row items-center justify-center text-[10px] sm:text-xs text-[11px] sm:text-xs font-semibold border text-center px-2 ${stepClass(
                    4
                  )}`}
                >

                  <CheckCheck className={`w-5 h-5 mr-2 ${stepIconColor(4)}`} />
                  <span>Final Disbursal</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-4 h-2 w-full rounded-full bg-[#d8efe6] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#10662A] transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>}

            {false && step === 1 && null}
            {false && step === 1 && (
              <form onSubmit={handleCheckEligibility}>
                <div className="flex justify-center">
                  <div className="w-full max-w-4xl rounded-2xl bg-white shadow-md border p-4 sm:p-6 space-y-6">

                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full bg-[#e4f6ea] flex items-center justify-center">
                        <Calculator className="w-5 h-5 text-[#10662A]" />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-[#390A5D]">
                          Part {autoPart} of 3 · {autoPart === 1 ? "The car" : autoPart === 2 ? "About you" : "Income"}
                        </h2>
                        <p className="text-xs md:text-sm text-[#390A5D] opacity-80">
                          One part at a time. Offers open after income. Documents come after you pick a lender.
                        </p>
                      </div>
                    </div>

                    {autoPart === 1 && (
                    <>
                    {/* Loan estimator */}
                    <div className="rounded-xl bg-gradient-to-r from-[#F5FFF8] via-[#F5FFF8] to-white border border-[#d8efe6] p-4 md:p-5 space-y-4 pointer-events-auto">

                      <div className="flex items-center gap-2">
                        <Calculator className="w-5 h-5 text-[#10662A]" />
                        <h3 className="font-semibold text-[#390A5D] text-sm md:text-base">
                          Car Loan Estimator
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">


                        <div>
                          <label className="block text-xs font-medium text-[#390A5D] mb-1">
                            Car Type *
                          </label>
                          <select
                            name="carType"
                            value={form.carType}
                            onChange={handleInputChange}
                            className={`${selectClass} ${errors.carType ? "!border-red-500" : ""}`}
                          >
                            <option value="">Select Car Type</option>
                            <option value="new">New Car</option>
                            <option value="used-lt3">Used Car (less than 3 years)</option>
                            <option value="used-3-7">Used Car (3–7 years)</option>
                          </select>

                          {errors.carType && (
                            <p className="text-xs text-red-500 mt-0.5">
                              {errors.carType}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#390A5D] mb-1">
                            Car Brand *
                          </label>
<input
  type="text"
  name="carBrand"
  list="car-brand-list"
  value={form.carBrand}
  onChange={(e) =>
    setForm((p) => ({
      ...p,
      carBrand: e.target.value,
      carSegment: ""
    }))
  }
  placeholder="Select or type brand"
  className={`${inputClass} ${errors.carBrand ? "!border-red-500" : ""}`}
/>

<datalist id="car-brand-list">
  {Object.keys(CAR_BRANDS).map((brand) => (
    <option key={brand} value={brand} />
  ))}
</datalist>

{/* 👇 YE SELECT KE BAHAR HONA CHAHIYE */}
{errors.carBrand && (
  <p className="text-xs text-red-500">{errors.carBrand}</p>
)}

                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#390A5D] mb-1">
                            Car Model / Variant *
                          </label>
                      <input
  type="text"
  name="carSegment"
  list="car-model-list"
  value={form.carSegment}
  onChange={handleInputChange}
  placeholder="Select or type model"
  className={`${inputClass} ${errors.carSegment ? "!border-red-500" : ""}`}
/>

<datalist id="car-model-list">
  {form.carBrand &&
    (CAR_BRANDS[form.carBrand as keyof typeof CAR_BRANDS] || []).map((model: string) => (
      <option key={model} value={model} />
    ))}
</datalist>
{errors.carSegment && (
  <p className="text-xs text-red-500">{errors.carSegment}</p>
)}
                        </div>
                        {/* Car Price */}
                        <div className="space-y-1">
                          <label className="block text-xs font-medium text-[#390A5D]">
                            Car On-Road Price (₹) *
                          </label>

                          <input
                            type="number"
                            name="carPrice"
                            value={form.carPrice}
                            onChange={handleInputChange}
                          className={`${inputClass} ${errors.carPrice ? "!border-red-500" : ""}`}
                            placeholder="Enter car on-road price"
                          />

                          {errors.carPrice && (
                            <p className="text-xs text-red-500 mt-0.5">
                              {errors.carPrice}
                            </p>
                          )}

                          <p className="text-[11px] text-[#390A5D] opacity-80">
                            Minimum recommended car price: ₹ 2,00,000
                          </p>
                        </div>
                        {/* LTV */}
                        <div className="space-y-1">
                          <label className="block text-xs font-medium text-[#390A5D]">
                            Eligible Loan % of Car Value
                          </label>
                          <input
                            type="number"
                            value={
                              form.carType
                                ? CAR_RULES[form.carType as keyof typeof CAR_RULES].ltv * 100
                                : ""
                            }
                            readOnly
                            className="block w-full rounded-lg border border-slate-200 bg-[#F5FFF8] px-3 py-2.5 text-sm text-[#390A5D]"
                          />

                          <p className="text-[11px] text-[#390A5D] opacity-80">
                            Based on selected car type
                          </p>
                        </div>

                        {/* Max Loan */}
                        <div className="space-y-1">
                          <label className="block text-xs font-medium text-[#390A5D]">
                            Approx. Eligible Car Loan
                          </label>
                          <input
                            type="text"
                            readOnly
                            value={
                              maxLoan
                                ? `₹ ${maxLoan.toLocaleString("en-IN")}`
                                : ""
                            }
                            className="block w-full rounded-lg border border-[#9ac7ae] bg-[#F5FFF8] px-3 py-2.5 text-sm font-semibold text-[#10662A]"
                          />
                          <p className="text-[11px] text-[#390A5D] opacity-80">
                            Actual eligibility will depend on your profile.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end border-t border-[#eef6f0] pt-4">
                      <button type="button" onClick={advanceAuto} className="rounded-full bg-[#10662A] px-6 py-2.5 text-sm font-semibold text-white">Continue</button>
                    </div>
                    </>
                    )}

                    {autoPart === 2 && (
                    <>
                    {/* MAIN FORM */}
                    {/* Row 1 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#390A5D] mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          value={form.fullName}
                          onChange={handleInputChange}
                          className={`${inputClass} ${errors.fullName ? "!border-red-500" : ""}`}
                          placeholder="Enter your full name"
                        />
                        {errors.fullName && (
                          <p className="text-xs text-red-500 mt-0.5">
                            {errors.fullName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#390A5D] mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleInputChange}
                      className={`${inputClass} ${errors.email ? "!border-red-500" : ""}`}
                          placeholder="Enter your email"
                        />
                        {errors.email && (
                          <p className="text-xs text-red-500 mt-0.5">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Aadhaar */}
                      <div>
                        <label className="block text-xs font-medium text-[#390A5D] mb-1">
                          Aadhaar Number
                        </label>
                        <input
                          type="text"
                          name="aadhaar"
                          value={form.aadhaar}
                          onChange={handleInputChange}
                          className={inputClass}
                          placeholder="12-digit Aadhaar number"
                          maxLength={12}
                        />
                        {errors.aadhaar && (
                          <p className="text-xs text-red-500">{errors.aadhaar}</p>
                        )}
                      </div>

                      {/* PAN */}
                      <div>
                        <label className="block text-xs font-medium text-[#390A5D] mb-1">
                          PAN Number
                        </label>
                        <input
                          type="text"
                          name="pan"
                          value={form.pan}
                          onChange={handleInputChange}
                          className={inputClass}
                          placeholder="ABCDE1234F"
                          maxLength={10}
                        />
                        {errors.pan && (
                          <p className="text-xs text-red-500">{errors.pan}</p>
                        )}
                      </div>
                    </div>
                    {/* Row 2 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#390A5D] mb-1">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          name="mobile"
                          value={form.mobile}
                          onChange={handleInputChange}
                        className={`${inputClass} ${errors.mobile ? "!border-red-500" : ""}`}
                          placeholder="Enter 10-digit mobile number"
                        />
                        {errors.mobile && (
                          <p className="text-xs text-red-500 mt-0.5">
                            {errors.mobile}
                          </p>
                        )}
                      </div>
                      <div>


                        <div>
                          <label className="block text-xs font-medium text-[#390A5D] mb-1">
                            Car Loan Amount Required *
                          </label>

                          <input
                            type="number"
                            name="loanAmount"
                            value={form.loanAmount}
                            onChange={(e) => {
                              const value = e.target.value;
                              const num = Number(value);

                              // allow empty
                              if (!value) {
                                setForm((p) => ({ ...p, loanAmount: "" }));
                                return;
                              }

                              // block negative
                              if (num < 0) return;

                              setForm((p) => ({ ...p, loanAmount: value }));

                              // validation
                              if (num > maxLoan) {
                                setErrors((p) => ({
                                  ...p,
                                  loanAmount: `Maximum eligible loan is ₹ ${maxLoan.toLocaleString(
                                    "en-IN"
                                  )}`,
                                }));
                              } else {
                                setErrors((p) => ({ ...p, loanAmount: "" }));
                              }
                            }}
                            className={`${inputClass} ${errors.loanAmount ? "!border-red-500" : ""}`}
                            placeholder={`Up to ₹ ${maxLoan.toLocaleString("en-IN")}`}
                          />
{errors.loanAmount && (
  <p className="text-xs text-red-500">{errors.loanAmount}</p>
)}
                        

                          <p className="text-[11px] text-[#390A5D] opacity-80">
                            Eligible up to ₹ {maxLoan.toLocaleString("en-IN")} based on car value
                          </p>
                        </div>

                      </div>
                    </div>

                    <div className="flex justify-between border-t border-[#eef6f0] pt-4">
                      <button type="button" onClick={() => setAutoPart(1)} className="rounded-full border border-[#d8ecdd] px-5 py-2.5 text-sm font-semibold text-[#10662A]">Back</button>
                      <button type="button" onClick={advanceAuto} className="rounded-full bg-[#10662A] px-6 py-2.5 text-sm font-semibold text-white">Continue</button>
                    </div>
                    </>
                    )}

                    {autoPart === 3 && (
                    <>
                    {/* Row 3 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#390A5D] mb-1">
                          City *
                        </label>
                       <input
  type="text"
  name="city"
  list="city-list"
value={form.city}
onChange={handleInputChange}

  placeholder="Select or type your city"
  className={`${inputClass} ${errors.city ? "!border-red-500" : ""}`}
/>

<datalist id="city-list">
  {CITY_LIST.map((city) => (
    <option key={city} value={city} />
  ))}
</datalist>

                        {errors.city && (
                          <p className="text-xs text-red-500 mt-0.5">
                            {errors.city}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#390A5D] mb-1">
                          Employment Type *
                        </label>
                        <select
                          name="employmentType"
                          value={form.employmentType}
                          onChange={handleInputChange}
                          className={`${selectClass} ${errors.employmentType ? "!border-red-500" : ""}`}                  >
                          <option value="">Select Employment Type</option>
                          <option value="salaried">Salaried</option>
                          <option value="self-employed">Self-Employed</option>
                          <option value="self-employed-professional">
                            Self Employed Professional
                          </option>
                          <option value="government">Government Employee</option>
                        </select>
                        {errors.employmentType && (
                          <p className="text-xs text-red-500 mt-0.5">
                            {errors.employmentType}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 4 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Monthly Income */}
                      <div>
                        <label className="block text-xs font-medium text-[#390A5D] mb-1">
                          Monthly Net Salary / Income (₹) *
                        </label>
                        <input
                          type="number"
                          name="formMonthlyIncome"
                          value={form.formMonthlyIncome}
                          onChange={handleInputChange}
                          className={`${inputClass} ${errors.formMonthlyIncome ? "!border-red-500" : ""}`}
                          placeholder="Enter monthly income"
                        />
                        {errors.formMonthlyIncome && (
                          <p className="text-xs text-red-500">{errors.formMonthlyIncome}</p>
                        )}
                      </div>

                      {/* Existing EMI */}
                      <div>
                        <label className="block text-xs font-medium text-[#390A5D] mb-1">
                          Total Existing EMIs (₹)
                        </label>
                        <input
                          type="number"
                          name="existingEmi"
                          value={form.existingEmi}
                          onChange={handleInputChange}
                          className={inputClass}
                          placeholder="0 if none"
                        />
                      </div>
                    </div>

                    {/* Row 5 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#390A5D] mb-1">
                          Company Type *
                        </label>
                        <select
                          name="companyType"
                          value={form.companyType}
                          onChange={handleInputChange}
                         className={`${selectClass} ${errors.companyType ? "!border-red-500" : ""}`}
                        >
                          <option value="">Select Company Type</option>
                          <option value="private">Private Ltd</option>
                          <option value="public">Public Ltd</option>
                          <option value="government">Government</option>
                          <option value="msme">MSME</option>
                          <option value="proprietor">Proprietorship</option>
                        </select>

                        {errors.companyType && (
                          <p className="text-xs text-red-500 mt-0.5">
                            {errors.companyType}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#390A5D] mb-1">
                          Total Work Experience *
                        </label>
                        <select
                          name="workExperience"
                          value={form.workExperience}
                          onChange={handleInputChange}
                        className={`${selectClass} ${errors.workExperience ? "!border-red-500" : ""}`}
                        >
                          <option value="">Select Experience</option>
                          <option value="0-1">Less than 1 year</option>
                          <option value="1-3">1 – 3 years</option>
                          <option value="3-5">3 – 5 years</option>
                          <option value="5+">More than 5 years</option>
                        </select>

                        {errors.workExperience && (
                          <p className="text-xs text-red-500 mt-0.5">
                            {errors.workExperience}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 6 – Aadhaar & PAN */}
                  



                    {/* Privacy */}
                    <div className="flex items-start gap-2 text-xs md:text-sm text-[#390A5D]">
                      <input
  id="privacyPolicy"
  name="agreePrivacy"
  type="checkbox"
  checked={form.agreePrivacy}
  onChange={handleInputChange}
  className={`${errors.agreePrivacy ? "ring-2 ring-red-500" : ""}`}
/>

                      <div>
                        <label htmlFor="privacyPolicy" className="font-medium">
                          I authorize Rupeedial to call or SMS or email me. I have
                          accepted the terms of the{" "}
                          <a href="/privacy-policy" className="text-[#10662A] underline">
                            privacy policy
                          </a>
                          .
                        </label>
                        {errors.agreePrivacy && (
                          <p className="text-xs text-red-500 mt-0.5">
                            {errors.agreePrivacy}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-between border-t border-[#eef6f0] pt-4">
                      <button type="button" onClick={() => setAutoPart(2)} className="rounded-full border border-[#d8ecdd] px-5 py-2.5 text-sm font-semibold text-[#10662A]">Back</button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-[#10662A] px-6 py-2.5 text-sm font-semibold text-white"
                      >
                        <ArrowRight className="w-4 h-4" />
                        Check Car Loan Eligibility
                      </button>
                    </div>
                    </>
                    )}


                  </div>
                </div>
              </form>
            )}

            {/* STEP 2 – COMPARE OFFERS */}

            {step === 2 && loanDetails && (

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">


                <div className="mb-4 border-b border-slate-100 pb-4">
                  <h2 className="flex items-center gap-2 text-base font-semibold text-[#390A5D] md:text-lg">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#10662A]/10 text-[#10662A] text-xs font-bold">
                      2
                    </span>
                    Compare Car Loan Offers from Top Banks
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    Based on your car value, profile and selected banks, these offers are suitable for you.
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
                  <div className="grid gap-4 grid-cols-1 md:grid-cols-[260px,minmax(0,1fr)]">
                    {/* FILTERS */}
                    <aside className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-800 shadow-sm">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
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
                              Car Loan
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
                        {adjustedOffers.map((offer) => {

                          const isSelected = selectedBanks.some((b) => b.id === offer.id);

                          return (
                           <article className={`flex flex-col md:flex-row md:items-center md:justify-between gap-3 rounded-xl border bg-white px-4 py-4 shadow-sm
${isSelected ? "border-[#10662A]" : "border-slate-200"}`}>
                              {/* LEFT – BANK INFO */}
                              <div className="flex items-center gap-4 w-full md:w-[30%]">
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
                              <div className="w-full md:w-[15%]">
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
                              <div className="w-full md:w-[15%]">
                                <div className="text-[11px] text-slate-500">
                                  Indicative EMI (5 yrs)
                                </div>


                                <div className="font-semibold text-[#10662A]">
                                  ₹ {offer.emi.toLocaleString("en-IN")}
                                </div>

                              </div>

                              {/* ACTION */}
                              <div className="w-full md:w-[15%] text-right">
                                <button
                                  type="button"
                                  onClick={() => handleSelectOffer(offer)}
                                  className={`w-full md:w-auto rounded-full px-5 py-2 text-xs font-semibold text-white transition
    ${isSelected
                                      ? "bg-[#10662A]"
                                      : "bg-slate-400 hover:bg-[#10662A]"
                                    }`}
                                >
                                  {isSelected ? "Selected ✓" : "Select"}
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
                          onClick={goToPrevStep}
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
                          onClick={goToNextStep}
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

            {/* STEP 3 – APPLICATION FORM (with Document Upload) */}
            {step === 3 && loanDetails && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
                <div className="mb-4 border-b border-slate-100 pb-4">

                  <h2 className="flex items-center gap-2 text-base font-semibold text-[#390A5D] md:text-lg">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#10662A]/10 text-[#10662A] text-xs font-bold">
                      3
                    </span>
                    Complete Your Car Loan Application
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
                     className="flex flex-col md:flex-row md:items-center md:justify-between gap-3  rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      >
                        <div>
                          <div className="font-semibold text-[#10662A]">
                            {bank.bankName}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            Interest: {bank.interestRate}% | Indicative EMI: ₹{" "}
                            {(bank.emi || indicativeEmi(loanDetails.loanAmount, bank.interestRate)).toLocaleString("en-IN")}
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
                  <summary className="cursor-pointer text-sm font-semibold text-[#10662A]">Review car, income and contact</summary>
                <h3 className="mb-3 mt-4 text-sm font-semibold text-[#390A5D]">
                  Personal &amp; Employment Information
                </h3>
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className={inputClass}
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
                      className={inputClass}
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
                      className={inputClass}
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
                      className={inputClass}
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
                      className={inputClass}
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
                      className={selectClass}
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

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Company Type
                    </label>
                    <input
                      type="text"
                      className={`${inputClass} bg-slate-100`}
                      value={loanDetails.companyType}
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      City
                    </label>
                  <input
  type="text"
  name="city"
  list="city-list"
value={loanDetails.city}
onChange={(e) =>
  updateLoanDetails("city", e.target.value)
}
  placeholder="Type or select city"
  className={`${inputClass} ${errors.city ? "!border-red-500" : ""}`}
/>

<datalist id="city-list">
  {CITY_LIST.map((city) => (
    <option key={city} value={city} />
  ))}
</datalist>

{errors.city && (
  <p className="text-xs text-red-500">{errors.city}</p>
)}
                  </div>
                </div>



                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      PAN (masked)
                    </label>
                   <input
  type="text"
  className={`${inputClass} ${errors.pan ? "!border-red-500" : ""}`}
value={loanDetails.pan || ""}
  onChange={(e) =>
    updateLoanDetails(
      "pan",
      e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10)
    )
  }
  placeholder="ABCDE1234F"
/>
{loanDetails.pan && errors.pan && (
  <p className="text-xs text-red-500">{errors.pan}</p>
)}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Aadhaar (masked)
                    </label>
                   <input
  type="text"
  className={`${inputClass} ${errors.aadhaar ? "!border-red-500" : ""}`}
value={loanDetails.aadhaar || ""}
  onChange={(e) =>
    updateLoanDetails(
      "aadhaar",
      e.target.value.replace(/\D/g, "").slice(0, 12)
    )
  }
  placeholder="12-digit Aadhaar"
/>
{loanDetails.aadhaar && errors.aadhaar && (
  <p className="text-xs text-red-500">{errors.aadhaar}</p>
)}
                  </div>
                </div>

                </details>
                <div className="mt-6 rounded-2xl border border-[#e3efe6] p-4">
                  <h3 className="text-[15px] font-bold text-[#1f1a2e]">Documents</h3>
                  <p className="mt-1 text-xs text-slate-500">The expert collects RC, income proof and bank statement after the call.</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <button type="button" aria-pressed={docMode === "later"} onClick={() => setDocMode("later")} className={`rounded-2xl border p-3 text-left text-sm ${docMode === "later" ? "border-[#10662A] bg-[#E8F7EC]" : "border-[#d8ecdd]"}`}>Expert collects them</button>
                    <button type="button" aria-pressed={docMode === "now"} onClick={() => setDocMode("now")} className={`rounded-2xl border p-3 text-left text-sm ${docMode === "now" ? "border-[#10662A] bg-[#E8F7EC]" : "border-[#d8ecdd]"}`}>Upload now</button>
                  </div>
                  {docMode === "now" && (
                  <div className="mt-4 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">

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
                          Sale agreement / Allotment letter / Property papers (PDF)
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

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Loan Purpose
                    </label>
                    <input
                      type="text"
                      className={`${inputClass} bg-slate-100`}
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
                    onClick={goToPrevStep}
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
                      : "Submit Car Loan Application"}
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
                    Car Loan Application Submitted Successfully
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
                      Your application for{" "}
                      <span className="font-semibold text-emerald-700">
                        Car Loan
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
                            ₹ {(bank.emi || indicativeEmi(loanDetails.loanAmount, bank.interestRate)).toLocaleString("en-IN")} @ {bank.interestRate}% indicative
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-2">
                      Final rate and EMI are confirmed only after verification.
                    </div>
                  </div>
                  <div className="mt-4 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownloadApplication}
                      className="rounded-lg bg-[#10662A] px-5 py-2 text-sm font-semibold text-white shadow hover:bg-[#0e5523]"
                    >
                      ⬇ Download Application
                    </button>

                    <a
                      href="/"
                      className="rounded-lg border border-[#10662A] px-5 py-2 text-sm font-semibold text-[#10662A] hover:bg-[#F5FFF8]"
                    >
                      Go to Home
                    </a>
                  </div>

                </div>
              </div>
            )}
          </div></section>
      </main>
      <section className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="space-y-8 text-sm sm:text-base text-[#390A5D]">

            {/* What is Car Loan */}
            <div>
              <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
                What Is a Car Loan?
              </h2>
              <p className="leading-relaxed">
                A car loan is a secured financing option in which the vehicle you
                purchase serves as collateral. Banks and NBFCs assess factors such
                as your income, credit score, employment profile, and vehicle details
                to decide your loan eligibility, applicable interest rate, and
                repayment tenure.
              </p>
            </div>

            {/* Options */}
            <div>
              <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
                Available Car Loan Options
              </h2>
              <ul className="list-disc pl-5 space-y-3 leading-relaxed">
                <li>New car loans for purchasing brand-new vehicles</li>
                <li>Used car loans for pre-owned vehicles up to 7 years old</li>
                <li>Top-up loans on existing car loan accounts</li>
                <li>Balance transfer facility to lower your interest rate</li>
                <li>Special car loans for electric vehicles (EVs)</li>
              </ul>
            </div>

            {/* Why Rupeedial */}
            <div>
              <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
                Why Choose Rupeedial for Your Car Loan?
              </h2>
              <ul className="list-disc pl-5 space-y-3 leading-relaxed">
                <li>
                  <strong>Compare multiple lenders:</strong> Easily compare interest
                  rates, EMIs, charges and processing timelines from top banks and
                  NBFCs in one place.
                </li>
                <li>
                  <strong>End-to-end digital journey:</strong> Check eligibility,
                  upload documents and track your application seamlessly through a
                  mostly online process.
                </li>
                <li>
                  <strong>Matched to your details:</strong> A specialist uses the income and car details you share. The lender decides approval.
                </li>
                <li>
                  <strong>Pricing comes from the lender:</strong> Any rate, fee or tenure on this page is indicative until the lender confirms it.
                </li>
                <li>
                  <strong>Expert support:</strong> Assistance from documentation to
                  post-disbursal support.
                </li>
              </ul>
            </div>

            {/* Documents */}
            <div>
              <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
                Documents You May Need
              </h2>
              <ul className="list-disc pl-5 space-y-3 leading-relaxed">
                <li>Applicant KYC documents such as PAN card and Aadhaar</li>
                <li>Latest 3–6 months salary slips or valid income proof</li>
                <li>Bank account statements for the last 6–12 months</li>
                <li>
                  Address proof including utility bill, rent agreement, passport or
                  Aadhaar
                </li>
                <li>
                  Form 16, ITR or GST returns depending on lender requirements
                </li>
                <li>
                  For balance transfer: existing loan letter and foreclosure
                  statement
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>
<section className="mt-10 bg-[#F5FFF8] py-6">
  <div className="max-w-6xl mx-auto px-4">

    <h2 className="text-xl font-bold text-[#10662A] text-center mb-4">
      Car / Auto Loan – FAQs
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          What is an Auto (Car) Loan?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          An auto loan is used to purchase a new or used car, where the vehicle
          itself acts as collateral for the loan.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          How much car loan can I get?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          The share of the on-road price that can be financed depends on the car, your profile and the lender. This page does not fix that share.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          Is down payment required for car loan?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          Many lenders ask for a down payment. The amount is on that lender’s offer.
        </p>
      </details>

      <details className="bg-white border rounded-lg p-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
          What is the tenure of an auto loan?
        </summary>
        <p className="mt-2 text-xs text-slate-600">
          Tenure is set by the lender and can differ for a new car and a used car.
        </p>
      </details>

    </div>
    <p className="mt-6 text-center text-xs text-slate-600">
      RupeeDial is a facilitator. It is not a bank or an NBFC, and it does not sanction car loans. Related pages:{" "}
      <a className="font-semibold text-[#10662A]" href="/personal-loan">Personal Loan</a>,{" "}
      <a className="font-semibold text-[#10662A]" href="/home-loan">Home Loan</a>,{" "}
      <a className="font-semibold text-[#10662A]" href="/expert">Talk to an Expert</a>.
    </p>
  </div>
</section>

    </div>
  );
};

export default AutoLoanPage;
