import React, { useMemo, useState, useEffect } from "react";
import { apiUrl } from "../config/api";
import { CRM_API_URL } from "../data/partnerPlans";
import { LoanQuickForm, submitQuickLead, type LoanQuickValues } from "../components/LoanQuickForm";
import { LoanHeroCopy } from "../components/LoanHeroCopy";
import { loanFigureNote } from "../components/loans/figureNotes";

type Step = 1 | 2 | 3 | 4;

interface Step1Form {
  loanType: string;
  fullName: string;
  email: string;
  mobile: string;
  loanAmount: string;
  city: string;
  employmentType: string;
  calcMonthlyIncome: string;
  formMonthlyIncome: string;
  existingEmi: string;
  companyType: string;
  workExperience: string;
  agreePrivacy: boolean;
  purpose: string;
  aadhaar: string;
  pan: string;
  companyName: string;
  motherName: string;
officialEmail: string;
}

interface LoanDetails {
  loanType: string;
  fullName: string;
 motherName: string; 
  email: string;
  officialEmail: string; 
  mobile: string;
  loanAmount: number;
  city: string;
  employmentType: string;
  calcMonthlyIncome: number;
  formMonthlyIncome: number;
  existingEmi: number;
  companyType: string;
  workExperience: string;
  purpose?: string;
  aadhaar?: string;
  pan?: string;
  companyName: string;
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

// simple EMI helper – 5 years, default 13% p.a.
const calculateEmi = (
  principal: number,
  annualRate: number,
  tenureMonths: number
): number => {
  if (!principal || principal <= 0) return 0;
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / tenureMonths;
  const pow = Math.pow(r + 1, tenureMonths);
  return (principal * r * pow) / (pow - 1);
};

const principalForEmi = (emi: number, annualRate = 13, tenureMonths = 60): number => {
  if (!emi || emi <= 0) return 0;
  const r = annualRate / 12 / 100;
  const pow = Math.pow(1 + r, tenureMonths);
  const principal = (emi * (pow - 1)) / (r * pow);
  return Math.floor(principal / 1000) * 1000;
};

const offers: Offer[] = [
  // 🔹 TOP BANKS (Trusted)
  {
    id: "hdfc",
    bankName: "HDFC Bank",
    code: "H",
    processingTime: "2 – 5 Days",
    interestRate: 10.75,
    emi: 0,
    apr: 11.8,
  },
  {
    id: "axis",
    bankName: "Axis Bank",
    code: "A",
    processingTime: "2 – 5 Days",
    interestRate: 10.49,
    emi: 0,
    apr: 11.2,
  },
  {
    id: "icici",
    bankName: "ICICI Bank",
    code: "I",
    processingTime: "2 – 5 Days",
    interestRate: 10.9,
    emi: 0,
    apr: 12.5,
  },
  {
    id: "kotak",
    bankName: "Kotak Mahindra Bank",
    code: "K",
    processingTime: "2 – 5 Days",
    interestRate: 10.99,
    emi: 0,
    apr: 12.3,
  },
  {
    id: "sbi",
    bankName: "State Bank of India (SBI)",
    code: "S",
    processingTime: "3 – 7 Days",
    interestRate: 11.0,
    emi: 0,
    apr: 12.6,
  },

  // 🔹 NBFC (Strong Personal Loan Players)
  {
    id: "bajaj",
    bankName: "Bajaj Finserv",
    code: "B",
    processingTime: "Instant – 2 Days",
    interestRate: 11.0,
    emi: 0,
    apr: 13.0,
  },
  {
    id: "tatacapital",
    bankName: "Tata Capital",
    code: "T",
    processingTime: "2 – 4 Days",
    interestRate: 11.5,
    emi: 0,
    apr: 13.5,
  },
  {
    id: "adityabirla",
    bankName: "Aditya Birla Finance",
    code: "A",
    processingTime: "2 – 4 Days",
    interestRate: 11.99,
    emi: 0,
    apr: 14.2,
  },
  {
    id: "lnt",
    bankName: "L&T Finance",
    code: "L",
    processingTime: "3 – 5 Days",
    interestRate: 12.5,
    emi: 0,
    apr: 14.8,
  },
  {
    id: "incred",
    bankName: "InCred Finance",
    code: "I",
    processingTime: "2 – 4 Days",
    interestRate: 13.0,
    emi: 0,
    apr: 15.5,
  },
  {
    id: "hdb",
    bankName: "HDB Financial Services",
    code: "H",
    processingTime: "3 – 6 Days",
    interestRate: 13.5,
    emi: 0,
    apr: 16.2,
  },

  // 🔹 DIGITAL LENDERS (VALID PL NBFCs)
  {
    id: "moneyview",
    bankName: "MoneyView",
    code: "M",
    processingTime: "Instant – 2 Days",
    interestRate: 14.0,
    emi: 0,
    apr: 17.0,
  },
  {
    id: "kreditbee",
    bankName: "KreditBee",
    code: "K",
    processingTime: "Instant – 2 Days",
    interestRate: 15.0,
    emi: 0,
    apr: 18.5,
  },
  {
    id: "payme",
    bankName: "PayMe India",
    code: "P",
    processingTime: "1 – 3 Days",
    interestRate: 16.0,
    emi: 0,
    apr: 19.5,
  },
];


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

const PURPOSES = [
  "Marriage",
  "Medical Emergency",
  "Education",
  "Home Renovation",
  "Travel",
  "Debt Consolidation",
  "Business Requirement",
  "Car Purchase",
  "Electronics / Appliances",
  "Other",
];

// Real-use product types as used in PL business
const LOAN_TYPE_LIST = [
  "Fresh Personal Loan",
  "Personal Loan Top-Up",
  "Balance Transfer – Existing Personal Loan (BT in PL)",
  "Balance Transfer with Top-Up / Cash Out (BT Cash Out)",
  "Credit Card Outstanding to Personal Loan (CC to PL)",
  "Personal Overdraft / Dropline OD (OD)",
];

const loanAmountOptions = [
  100000, 200000, 300000, 500000, 700000, 1000000, 1500000, 2000000,
];

interface BackendResponse {
  success: boolean;
  message?: string;
  leadId?: string;
}

const PersonalLoanPage: React.FC = () => {
 useEffect(() => {
  const title = "Personal Loan Online – Check Eligibility, Interest Rate & Apply | RupeeDial";
  const description = "Apply for a personal loan online. Compare offers from banks and NBFCs, check eligibility, documents required and EMI before you apply with RupeeDial.";
  const url = "https://rupeedial.com/personal-loan";
  const previousTitle = document.title;
  document.title = title;

  const setMeta = (selector: string, attr: "name" | "property", key: string, content: string) => {
    let node = document.querySelector(selector);
    const previous = node?.getAttribute("content") ?? null;
    if (!node) {
      node = document.createElement("meta");
      node.setAttribute(attr, key);
      document.head.appendChild(node);
    }
    node.setAttribute("content", content);
    return previous;
  };

  const prev = {
    description: setMeta('meta[name="description"]', "name", "description", description),
    robots: setMeta('meta[name="robots"]', "name", "robots", "index, follow"),
    ogTitle: setMeta('meta[property="og:title"]', "property", "og:title", title),
    ogDescription: setMeta('meta[property="og:description"]', "property", "og:description", description),
    ogUrl: setMeta('meta[property="og:url"]', "property", "og:url", url),
    twitterTitle: setMeta('meta[name="twitter:title"]', "name", "twitter:title", title),
    twitterDescription: setMeta('meta[name="twitter:description"]', "name", "twitter:description", description),
  };

  let canonical = document.querySelector('link[rel="canonical"]');
  const prevCanonical = canonical?.getAttribute("href") ?? null;
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", url);

  const faqs = [
    ["What is a Personal Loan?", "A personal loan is an unsecured loan for personal needs such as medical expenses, travel, a wedding or an emergency. The lender decides eligibility and the amount."],
    ["How much personal loan can I get?", "The loan amount depends on your income, credit profile and the lender’s policy. RupeeDial does not set a fixed amount."],
    ["Is collateral required for a personal loan?", "A personal loan is generally unsecured, so the lender does not take property as collateral. The lender’s own product rules still apply."],
    ["Who decides the personal loan interest rate and EMI?", "The bank or NBFC decides the interest rate, EMI, fees and tenure. Those figures appear on the lender’s offer, not as a RupeeDial rate."],
    ["How long does personal loan disbursal take?", "Disbursal time is set by the lender after it verifies your documents. RupeeDial does not promise a fixed number of hours or days."],
    ["Is RupeeDial the lender?", "No. RupeeDial is a facilitator. The bank or NBFC on your offer sanctions the loan and sets the rate, eligibility and approval."],
  ];
  const schema = document.createElement("script");
  schema.type = "application/ld+json";
  schema.id = "personal-loan-schema";
  schema.textContent = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://rupeedial.com/" },
        { "@type": "ListItem", position: 2, name: "Personal Loan", item: url },
      ],
    },
  ]);
  document.head.appendChild(schema);

  return () => {
    document.title = previousTitle;
    document.getElementById("personal-loan-schema")?.remove();
    if (prevCanonical) canonical?.setAttribute("href", prevCanonical);
    const restore: [string, string | null][] = [
      ['meta[name="description"]', prev.description],
      ['meta[name="robots"]', prev.robots],
      ['meta[property="og:title"]', prev.ogTitle],
      ['meta[property="og:description"]', prev.ogDescription],
      ['meta[property="og:url"]', prev.ogUrl],
      ['meta[name="twitter:title"]', prev.twitterTitle],
      ['meta[name="twitter:description"]', prev.twitterDescription],
    ];
    restore.forEach(([selector, value]) => {
      if (value) document.querySelector(selector)?.setAttribute("content", value);
    });
  };
}, []);

const [step2Errors, setStep2Errors] = useState<Record<string, string>>({});
  const [step, setStep] = useState<Step>(1);
  const [detailPart, setDetailPart] = useState<1 | 2 | 3>(1);
  const [docMode, setDocMode] = useState<"later" | "now">("later");
  const [loadingEligibility, setLoadingEligibility] = useState(false);

  const [form, setForm] = useState<Step1Form>({
    loanType: "",
    fullName: "",
    email: "",
    mobile: "",
    loanAmount: "",
    city: "",
    employmentType: "",
    calcMonthlyIncome: "40000",
    formMonthlyIncome: "",
    existingEmi: "0",
    companyType: "",
    workExperience: "",
    agreePrivacy: false,
    purpose: "",
    aadhaar: "",
    pan: "",
    motherName: "",
officialEmail: "",
companyName: "",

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

  setStep2Errors((prev) => ({
    ...prev,
    [key]: "",
  }));
};
  const selectedBank = primaryBank ? primaryBank.bankName : "—";
  const selectedRate = primaryBank ? primaryBank.interestRate : 0;
const selectedEmi = primaryBank
  ? Math.round(
      calculateEmi(loanDetails?.loanAmount || 0, primaryBank.interestRate, 60)
    )
  : 0;
  const [sortBy, setSortBy] = useState<
    "approval" | "interest" | "emi" | "processing"
  >("approval");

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

  const [foirGuide, setFoirGuide] = useState<{
    foir: number;
    totalEmi: number;
    income: number;
    suggested: number;
  } | null>(null);

  const progressWidth = useMemo(() => `${(step / 4) * 100}%`, [step]);
  const filteredOffers = useMemo(() => {
    let list = [...offers];

    // Interest rate filter
    if (interestFilter.length) {
      list = list.filter((o) => {
        if (interestFilter.includes("upto11")) return o.interestRate <= 11;
        if (interestFilter.includes("11to13"))
          return o.interestRate > 11 && o.interestRate <= 13;
        if (interestFilter.includes("above13")) return o.interestRate > 13;
        return true;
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
          return o.processingTime.includes("3");
        return true;
      });
    }

    // Sorting
    if (sortBy === "interest") list.sort((a, b) => a.interestRate - b.interestRate);
if (sortBy === "emi") {
  list.sort(
    (a, b) =>
      calculateEmi(loanDetails?.loanAmount || 0, a.interestRate, 60) -
      calculateEmi(loanDetails?.loanAmount || 0, b.interestRate, 60)
  );
}
if (sortBy === "approval") {
  list.sort((a, b) => a.interestRate - b.interestRate);
}
    if (sortBy === "processing")
      list.sort((a, b) => a.processingTime.localeCompare(b.processingTime));
    return list;
  }, [interestFilter, processingFilter, sortBy, loanDetails]);


  const calcMonthlyIncomeNum = useMemo(
    () => Number(form.calcMonthlyIncome || 0),
    [form.calcMonthlyIncome]
  );

  // Max indicative eligibility ~ 20x income
  const maxLoan = useMemo(
    () => calcMonthlyIncomeNum * 20,
    [calcMonthlyIncomeNum]
  );

  const currentLoanAmountDisplay =
    loanDetails && loanDetails.loanAmount
      ? loanDetails.loanAmount
      : form.loanAmount
        ? Number(form.loanAmount)
        : 100000;

  // NEW: indicative EMI for entered amount (5 yrs, ~13% p.a.)
  const indicativeEmi = useMemo(() => {
    const amount = Number(form.loanAmount || 0);
    if (!amount || amount <= 0) return 0;
    return Math.round(calculateEmi(amount, 13, 60));
  }, [form.loanAmount]);

  // NEW: FOIR (Fixed Obligation to Income Ratio)
  const foir = useMemo(() => {
    const income = Number(form.formMonthlyIncome || 0);
    const existing = Number(form.existingEmi || 0);
    if (!income || income <= 0 || !indicativeEmi) return 0;
    return ((existing + indicativeEmi) / income) * 100;
  }, [form.formMonthlyIncome, form.existingEmi, indicativeEmi]);

  // ---------- UI helper classes ----------
const getInputClass = (field: string) => {
  const hasError = errors[field] || step2Errors[field];

  return `mt-1 block w-full rounded-md px-3 py-2 text-sm shadow-sm border focus:outline-none focus:ring-2 
  ${
    hasError
      ? "border-red-500 focus:ring-red-500"
      : "border-slate-300 focus:ring-[#10662A]"
  }`;
};
const getSelectClass = (field: string) => {
  const hasError = errors[field] || step2Errors[field];

  return `mt-1 block w-full rounded-md border px-3 py-2 text-sm bg-white shadow-sm focus:outline-none focus:ring-2 
  ${
    hasError
      ? "border-red-500 focus:ring-red-500"
      : "border-slate-300 focus:ring-[#10662A]"
  }`;
};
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
  "mt-6 flex flex-col sm:flex-row items-center justify-center gap-3";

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

  const validateStep1 = (): Record<string, string> => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/i;
    const aadhaarRegex = /^\d{12}$/;
  const mobileRegex = /^[6-9]\d{9}$/;
    if (!form.loanType) {
      newErrors.loanType = "Please select loan type";
    }

    if (!form.fullName.trim())
      newErrors.fullName = "Please enter your full name";

    if (!form.email.trim() || !emailRegex.test(form.email))
      newErrors.email = "Please enter a valid email address";



if (!mobileRegex.test(form.mobile)) {
  newErrors.mobile = "Enter valid mobile number";
}

    const loanAmountNum = Number(form.loanAmount || 0);
    if (!form.loanAmount || loanAmountNum <= 0)
      newErrors.loanAmount = "Please enter required loan amount";

    if (!form.city) newErrors.city = "Please select your city";

    if (!form.employmentType)
      newErrors.employmentType = "Please select employment type";

    const calcIncome = Number(form.calcMonthlyIncome || 0);
    if (!form.calcMonthlyIncome || calcIncome < 15000)
      newErrors.calcMonthlyIncome =
        "Please enter your net monthly income (minimum ₹15,000).";

    const formIncome = Number(form.formMonthlyIncome || 0);
    if (!form.formMonthlyIncome || formIncome < 15000)
      newErrors.formMonthlyIncome =
        "Please enter your monthly income (minimum ₹15,000).";

    if (!form.companyType) newErrors.companyType = "Please select company type";

    if (!form.workExperience)
      newErrors.workExperience = "Please select work experience";

    if (!form.agreePrivacy)
      newErrors.agreePrivacy = "You must agree to the privacy policy";


if (!form.pan) {
  newErrors.pan = "PAN is required";
} else if (!panRegex.test(form.pan)) {
  newErrors.pan = "Enter valid PAN (ABCDE1234F)";
}

if (form.aadhaar && !aadhaarRegex.test(form.aadhaar)) {
  newErrors.aadhaar = "Aadhaar must be 12 digits";
}
    if (loanAmountNum > maxLoan && maxLoan > 0) {
      newErrors.loanAmount = `Requested amount is higher than the indicative eligibility based on your income (approx. limit ₹${maxLoan.toLocaleString(
        "en-IN"
      )}).`;
    }

    setErrors(newErrors);
    return newErrors;
  };

  const partForError = (key: string): 1 | 2 | 3 => {
    if (["loanType", "calcMonthlyIncome", "loanAmount", "city"].includes(key)) return 1;
    if (["fullName", "email", "officialEmail", "mobile", "pan", "aadhaar", "motherName"].includes(key)) return 2;
    return 3;
  };

  const continueDetail = (target: 2 | 3) => {
    const e: Record<string, string> = {};
    if (detailPart === 1) {
      if (!form.loanType) e.loanType = "Please select loan type";
      const calcIncome = Number(form.calcMonthlyIncome || 0);
      if (!form.calcMonthlyIncome || calcIncome < 15000) {
        e.calcMonthlyIncome = "Please enter your net monthly income (minimum ₹15,000).";
      }
      if (!Number(form.loanAmount || 0)) e.loanAmount = "Please enter required loan amount";
      if (!form.city) e.city = "Please select your city";
      if (!form.formMonthlyIncome && calcIncome >= 15000) {
        setFormValue("formMonthlyIncome", String(calcIncome));
      }
    }
    if (detailPart === 2) {
      if (!form.fullName.trim()) e.fullName = "Please enter your full name";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email address";
      if (!/^[6-9]\d{9}$/.test(form.mobile)) e.mobile = "Enter valid mobile number";
      if (!form.pan) e.pan = "PAN is required";
      else if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/i.test(form.pan)) e.pan = "Enter valid PAN (ABCDE1234F)";
      if (form.aadhaar && !/^\d{12}$/.test(form.aadhaar)) e.aadhaar = "Aadhaar must be 12 digits";
    }
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setDetailPart(target);
      document.getElementById("pl-wizard")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const openOffers = (loanAmountNum: number) => {
    const calcIncome = Number(form.calcMonthlyIncome || 0);
    const formIncome = Number(form.formMonthlyIncome || 0);
    const existingEmiNum = Number(form.existingEmi || 0);
    const details: LoanDetails = {
  loanType: form.loanType,
  fullName: form.fullName.trim(),
  motherName: form.motherName || "",
  email: form.email.trim(),
  officialEmail: form.officialEmail || "",
  mobile: form.mobile.trim(),
  loanAmount: loanAmountNum,
  city: form.city,
  employmentType: form.employmentType,
  calcMonthlyIncome: calcIncome,
  formMonthlyIncome: formIncome,
  existingEmi: existingEmiNum,
  companyType: form.companyType,
  workExperience: form.workExperience,
  companyName: form.companyName || "",
  purpose: form.purpose || undefined,
  aadhaar: form.aadhaar ? form.aadhaar.trim() : undefined,
  pan: form.pan ? form.pan.trim().toUpperCase() : undefined,
};

    setLoanDetails(details);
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
      const leadId = await submitQuickLead("personal-loan/apply", {
        loanType: "Personal Loan",
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        mobile: values.mobile,
        loanAmount: Number(values.loanAmount || 0),
        city: values.city.trim(),
        employmentType: values.employmentType,
        formMonthlyIncome: income,
        calcMonthlyIncome: income,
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

  const handleCheckEligibility = () => {
    setFoirGuide(null);

    const problems = validateStep1();
    const loanAmountNum = Number(form.loanAmount || 0);
    const formIncome = Number(form.formMonthlyIncome || 0);
    const existingEmiNum = Number(form.existingEmi || 0);

    const firstProblem = Object.keys(problems)[0];
    if (firstProblem) {
      setDetailPart(partForError(firstProblem));
      document.getElementById("pl-wizard")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const approxEmi = Math.round(calculateEmi(loanAmountNum, 13, 60));
    const totalEmi = approxEmi + existingEmiNum;
    const foirVal = formIncome > 0 ? (totalEmi / formIncome) * 100 : 0;
    const room = Math.max(0, formIncome * 0.6 - existingEmiNum);
    const suggested = principalForEmi(room);

    if (foirVal > 65) {
      setFoirGuide({
        foir: foirVal,
        totalEmi,
        income: formIncome,
        suggested,
      });
      return;
    }

    openOffers(loanAmountNum);
  };

  const handlePrev = () => {
    setStep((prev) => (prev > 1 ? ((prev - 1) as Step) : prev));
  };

const handleNextFromStep2 = () => {
  if (!loanDetails) return;

  if (selectedBanks.length === 0) {
    alert("Please select at least one bank");
    return;
  }

  setStep(3);
};
 const handleSelectOffer = (offer: Offer) => {
  setSelectedBanks((prev) => {
    const exists = prev.find((b) => b.id === offer.id);

    let updated;
    if (exists) {
      updated = prev.filter((b) => b.id !== offer.id);
    } else {
      updated = [...prev, offer];
    }

    setCanProceed(updated.length > 0);
    return updated;
  });
};



  const handleSubmitApplication = async (): Promise<void> => {
   

    if (!loanDetails) {
      alert("Missing loan details.");
      return;
    }

 

    try {
      const formData = new FormData();

      // JSON fields - backend expects these exact keys
if (!loanDetails.motherName?.trim()) {
  alert("Mother name is required");
  return;
}

if (loanDetails.employmentType === "salaried" && !loanDetails.officialEmail?.trim()) {
  alert("Official email is required");
  return;
}
if (loanDetails.officialEmail?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loanDetails.officialEmail.trim())) {
  alert("Please enter a valid official email");
  return;
}
 if (!agreeAppTerms) {
      alert("Please agree to the terms and conditions.");
      return;
    }
       setSubmitting(true);

      if (import.meta.env.VITE_DIRECT_CRM === "1") {
        const key =
          (import.meta.env.VITE_CRM_PUBLIC_API_KEY as string | undefined) ||
          "rupeedial-website-key-change-me";
        const res = await fetch(`${CRM_API_URL}/api/public/product-loan`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-API-Key": key },
          body: JSON.stringify({
            full_name: loanDetails.fullName,
            mobile: loanDetails.mobile,
            email: loanDetails.email,
            city: loanDetails.city,
            product: loanDetails.loanType || "Personal Loan",
            loan_amount: loanDetails.loanAmount,
            monthly_income: loanDetails.formMonthlyIncome,
            employment: loanDetails.employmentType,
            bank_preference: selectedBanks.map((bank) => bank.bankName).join(", "),
          }),
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || data?.success !== true) {
          throw new Error(typeof data?.detail === "string" ? data.detail : "Could not save the application");
        }
        setLeadId(data.reference_id);
        setStep(4);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      formData.append("loanDetails", JSON.stringify(loanDetails));

      formData.append(
        "selectedBanks",
        JSON.stringify(
          selectedBanks.map((b) => ({
            id: b.id,
            bankName: b.bankName,
            interestRate: b.interestRate,
            emi: Math.round(
  calculateEmi(loanDetails.loanAmount, b.interestRate, 60)
)
          }))
        )
      );




      if (docMode === "now") {
      uploaded.kyc.forEach((file) => formData.append("kyc[]", file));
      uploaded.incomeProof.forEach((file) => formData.append("incomeProof[]", file));
      uploaded.bankStatement.forEach((file) => formData.append("bankStatement[]", file));
      uploaded.other.forEach((file) => formData.append("other[]", file));
      }

      const res = await fetch(apiUrl("personal-loan/apply"),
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
      } catch (e: unknown) {
        console.error(e);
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
🟢 Rupeedial - Personal Loan Application  
────────────────────────────────────────────

📌 Application Details
• Application ID: ${leadId || "-"}
• Bank: ${selectedBank}
• Product Type: ${loanDetails.loanType}
• Loan Amount: ₹ ${loanDetails.loanAmount.toLocaleString("en-IN")}
• Interest Rate: ${selectedRate}% p.a
• Approx EMI: ₹ ${selectedEmi.toLocaleString("en-IN")}
• Duration: 5 Years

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
              badge="Personal Loan"
              title="Personal Loan Online – Compare & Apply"
              description="Apply for a personal loan online. Banks and NBFCs share offers for medical, travel, wedding and other personal expenses. The lender decides the rate, amount and approval."
              points={[
                "No collateral on this product",
                "Salaried and self-employed applicants",
                "Banks and NBFCs on one form",
                "A specialist calls for income proof",
              ]}
              notes={{
                charges: "✔ Fees are shown on the lender’s offer",
                credit: "This form is an enquiry. Any credit-score check is decided by the lender.",
                call: "A loan expert will call you about this application. The call time is not fixed.",
              }}
              context={loanFigureNote}
            />
          </div>
          <div className="w-full h-fit w-full max-w-[440px] shrink-0 self-start md:w-[440px]">
            <LoanQuickForm
              eyebrow="Personal loan"
              title="Apply for a personal loan"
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
                    Part {detailPart} of 3 · {detailPart === 1 ? "Loan and income" : detailPart === 2 ? "About you" : "Work details"}
                  </h2>
                </div>

                {detailPart === 1 && (
                <div className="mb-6 rounded-2xl border border-[#d8ecdd] bg-gradient-to-br from-[#f4faf6] to-white p-4 md:p-5">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#390A5D]">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm text-[#10662A] text-xs font-bold">
                      PL
                    </span>
                    Personal Loan Eligibility &amp; Product Type
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-[#390A5D]">
                        Net Monthly Income (₹) *
                      </label>
                      <input
                        type="number"
                        id="calcMonthlyIncome"
                        className={getInputClass("calcMonthlyIncome")}
                        min={15000}
                        value={form.calcMonthlyIncome}
                        onChange={handleInputChange}
                      />
                      <p className="mt-1 text-[11px] text-[#390A5D]">
                        Minimum recommended income: ₹ 15,000
                      </p>
                      {errors.calcMonthlyIncome && (
                        <p className={errorClass}>
                          {errors.calcMonthlyIncome}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-[#390A5D]">
                        Approx. Eligible Personal Loan
                      </label>
                      <input
                        type="text"
                        className={`${getInputClass("")} bg-slate-100`}
                        value={
                          maxLoan > 0
                            ? `₹ ${maxLoan.toLocaleString("en-IN")}`
                            : "Enter income to view eligibility"
                        }
                        readOnly
                      />
                      <p className="mt-1 text-[11px] text-[#390A5D]">
                        Indicative limit ~ 20× monthly income
                      </p>
                    </div>

                    <div>
                      <label
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="loanType"
                      >
                        Loan Type / Product *
                      </label>
                      <select
                        id="loanType"
                       className={getSelectClass("loanType")}
                        value={form.loanType}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Loan Type</option>
                        {LOAN_TYPE_LIST.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      {errors.loanType && (
                        <p className={errorClass}>{errors.loanType}</p>
                      )}
                    </div>
                  </div>
                </div>
                )}

                <div className="space-y-4">
                  {detailPart === 2 && (
                  <>
                  {/* Row: Full Name + Aadhaar */}
                  <div className="grid gap-4 md:grid-cols-2">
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
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="pan"
                      >
                        PAN Number *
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
                  <div className="grid gap-4 md:grid-cols-2">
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
                        onChange={(e) => {
  const val = e.target.value.replace(/\D/g, "").slice(0, 10);
  setFormValue("mobile", val);
}}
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
                    </div>
                  </div>

                  <div className="flex justify-between border-t border-[#eef6f0] pt-4">
                    <button type="button" className={outlineBtnClass} onClick={() => setDetailPart(1)}>Back</button>
                    <button type="button" className={primaryBtnClass} onClick={() => continueDetail(3)}>Continue</button>
                  </div>
                  </>
                  )}

                  {detailPart === 1 && (
                  <>
                  {/* Row: Loan Amount + City */}
                  <div className="grid gap-4 md:grid-cols-2">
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

                      {/* Indicative EMI & FOIR */}
                      {indicativeEmi > 0 && (
                        <p className="mt-1 text-[11px] text-[#390A5D]">
                          Approx EMI (5 yrs @ 13% p.a.):{" "}
                          <span className="font-semibold text-[#10662A]">
                            ₹ {indicativeEmi.toLocaleString("en-IN")}
                          </span>
                          {foir > 0 && (
                            <>
                              {" "}
                              • FOIR:{" "}
                              <span
                                className={
                                  foir > 65
                                    ? "font-semibold text-red-600"
                                    : "font-semibold text-[#10662A]"
                                }
                              >
                                {foir.toFixed(1)}%
                              </span>
                            </>
                          )}
                        </p>
                      )}

                      {errors.loanAmount && (
                        <p className={errorClass}>{errors.loanAmount}</p>
                      )}
                    </div>

                    {/* City */}
                    <div>
                      <label
                        className="text-xs font-semibold text-[#390A5D]"
                        htmlFor="city"
                      >
                        Current City *
                      </label>
                     <input
  list="cityList"
  id="city"
  className={getInputClass("city")}
  placeholder="Enter or select city"
  value={form.city}
  onChange={handleInputChange}
/>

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
                  <div className="flex justify-end border-t border-[#eef6f0] pt-4">
                    <button type="button" className={primaryBtnClass} onClick={() => continueDetail(2)}>Continue</button>
                  </div>
                  </>
                  )}

                  {detailPart === 3 && (
                  <>
                  {/* Row: Employment Type + Company Type */}
                  <div className="grid gap-4 md:grid-cols-2">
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
                  <div className="grid gap-4 md:grid-cols-2">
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
                    </div>
                  </div>

                  {/* Row: Work Experience */}
                  <div className="grid gap-4 md:grid-cols-2">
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
                        <option value="lt1">Less than 1 year</option>
                        <option value="1-3">1 - 3 years</option>
                        <option value="3-5">3 - 5 years</option>
                        <option value="gt5">More than 5 years</option>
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
                  {foirGuide && (
                    <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950">
                      <h3 className="mb-1 text-sm font-semibold">
                        This amount is above the usual income limit
                      </h3>
                      <p>
                        Income ₹{foirGuide!.income.toLocaleString("en-IN")} and total EMI about ₹{foirGuide!.totalEmi.toLocaleString("en-IN")} puts the obligation near {foirGuide!.foir.toFixed(1)}%. Banks often look for 60–65%. This page does not decline the loan.
                      </p>
                      <p className="mt-1">
                        {foirGuide!.suggested > 0
                          ? `A 5-year estimate that fits near 60% is about ₹${foirGuide!.suggested.toLocaleString("en-IN")}.`
                          : "Existing EMIs already use most of this income. A specialist can still review the case."}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {foirGuide!.suggested > 0 && (
                          <button
                            type="button"
                            className={outlineBtnClass}
                            onClick={() => {
                              setFormValue("loanAmount", String(foirGuide!.suggested));
                              setFoirGuide(null);
                            }}
                          >
                            Use ₹{foirGuide!.suggested.toLocaleString("en-IN")}
                          </button>
                        )}
                        <button
                          type="button"
                          className={primaryBtnClass}
                          onClick={() => openOffers(Number(form.loanAmount || 0))}
                        >
                          Continue with a specialist
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between border-t border-[#eef6f0] pt-4">
                    <button type="button" className={outlineBtnClass} onClick={() => setDetailPart(2)}>Back</button>
                    <button
                      type="button"
                      className={primaryBtnClass}
                      onClick={handleCheckEligibility}
                    >
                      Check Personal Loan Eligibility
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
                    Compare Personal Loan Offers from Top Banks
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    Based on your income, employment type, city and selected
                    product, these partner banks / NBFCs are suitable for your
                    requirement.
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
                  <div className="grid grid-cols-1 md:grid-cols-[260px,minmax(0,1fr)] gap-4">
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
                            setSortBy("approval");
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

  {/* Approval */}
  <label className="mb-1 flex items-center gap-2 cursor-pointer">
    <input
      type="radio"
      className="h-3 w-3"
      checked={sortBy === "approval"}
      onChange={() => setSortBy("approval")}
    />
    <span>Approval chances – High to Low</span>
  </label>

  {/* Interest */}
  <label className="mb-1 flex items-center gap-2 cursor-pointer">
    <input
      type="radio"
      className="h-3 w-3"
      checked={sortBy === "interest"}
      onChange={() => setSortBy("interest")}
    />
    <span>Interest: Low to High</span>
  </label>

  {/* EMI */}
  <label className="mb-1 flex items-center gap-2 cursor-pointer">
    <input
      type="radio"
      className="h-3 w-3"
      checked={sortBy === "emi"}
      onChange={() => setSortBy("emi")}
    />
    <span>EMI: Low to High</span>
  </label>

  {/* Processing */}
  <label className="mb-1 flex items-center gap-2 cursor-pointer">
    <input
      type="radio"
      className="h-3 w-3"
      checked={sortBy === "processing"}
      onChange={() => setSortBy("processing")}
    />
    <span>Processing Time</span>
  </label>
</div>

                      {/* LOAN AMOUNT */}
                      <div className="border-t border-slate-200 pt-3 mt-3">
                        <h4 className="text-[11px] font-semibold uppercase text-slate-500 mb-2">
                          Loan Amount (₹)
                        </h4>
                        <div className="flex items-center gap-2">
                          <div className="w-1/2">
                            <div className="text-[10px] text-slate-500 mb-1">
                              Min
                            </div>
                            <input
                              type="text"
                              className="w-full rounded-md border border-slate-300 px-2 py-1 text-[11px]"
                              defaultValue="1,00,000"
                            />
                          </div>
                          <div className="w-1/2">
                            <div className="text-[10px] text-slate-500 mb-1">
                              Max
                            </div>
                            <input
                              type="text"
                              className="w-full rounded-md border border-slate-300 px-2 py-1 text-[11px]"
                              defaultValue="20,00,000"
                            />
                          </div>
                        </div>
                        <p className="mt-1 text-[10px] text-slate-500">
                          Applied amount:{" "}
                          <span className="font-semibold text-[#10662A]">
                            ₹ {loanDetails.loanAmount.toLocaleString("en-IN")}
                          </span>
                        </p>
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
                              {loanDetails.loanType}
                            </span>
                          </div>
                          <div>
                            Loan Amount:{" "}
                            <span className="font-semibold text-[#390A5D]">
                              ₹{" "}
                              {loanDetails.loanAmount.toLocaleString("en-IN")}
                            </span>{" "}
                            | Tenure:{" "}
                            <span className="font-semibold text-[#390A5D]">
                              5 Years (illustrative)
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Cards */}
                      <div className="space-y-3">
                        {filteredOffers.map((offer) => {

                          const isSelected = selectedBanks.some((b) => b.id === offer.id);

                          return (
                            <article
                              key={offer.id}
                              className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 rounded-xl border bg-white px-5 py-4 shadow-sm transition
        ${isSelected
                                  ? "border-[#10662A]"
                                  : "border-slate-200 hover:border-[#10662A]"
                                }`}
                            >
                              {/* LEFT – BANK INFO */}
                              <div className="flex items-center gap-4 w-full md:w-full md:w-[30%]">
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

                              {/* APPROVAL */}
                              <div className="w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-[15%]">
                                <div className="text-[11px] text-slate-500">
                                  Chances of Approval
                                </div>
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">
                                  ● EXCELLENT
                                </span>
                              </div>

                              {/* INTEREST */}
                              <div className="w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-[15%]">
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
                              <div className="w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-[15%]">
                                <div className="text-[11px] text-slate-500">EMI (Approx.)</div>
                                <div className="font-semibold text-[#10662A]">
                                  ₹ {Math.round(
  calculateEmi(loanDetails?.loanAmount || 0, offer.interestRate, 60)
).toLocaleString("en-IN")}

                                </div>
                                <div className="text-[11px] text-slate-400">
                                  based on ₹ {loanDetails.loanAmount.toLocaleString("en-IN")}
                                </div>
                              </div>

                              {/* ACTION */}
                              <div className="w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-full md:w-[15%] text-left md:text-right">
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
                        {!canProceed && (
  <p className="text-red-500 text-xs mt-2">
    Please select at least one bank to proceed
  </p>
)}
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

            {/* STEP 3 – APPLICATION FORM (with Document Upload) */}
            {step === 3 && loanDetails && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
                <div className="mb-4 border-b border-slate-100 pb-4">
                  <h2 className="flex items-center gap-2 text-base font-semibold text-[#390A5D] md:text-lg">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#10662A]/10 text-[#10662A] text-xs font-bold">
                      3
                    </span>
                    Complete Your Personal Loan Application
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
Interest: {bank.interestRate}% | EMI: ₹ {Math.round(
  calculateEmi(loanDetails?.loanAmount || 0, bank.interestRate, 60)
).toLocaleString("en-IN")}
                          </div>
                        </div>

                        <span className="rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">
                          Selected
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-1 text-xs text-slate-700">
                    Loan Amount: ₹{" "}
                    {currentLoanAmountDisplay.toLocaleString("en-IN")} |
                    Interest Rate: {selectedRate}% p.a | Approx EMI: ₹{" "}
                    {selectedEmi.toLocaleString("en-IN")} (for indicative
                    tenure)
                  </p>
                </div>

                <div className="mb-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-[#e3efe6] p-3 text-sm"><div className="text-xs text-slate-500">Applicant</div><div className="font-semibold text-[#1f1a2e]">{loanDetails.fullName}</div><div className="text-xs text-slate-500">{loanDetails.mobile}</div></div>
                  <div className="rounded-2xl border border-[#e3efe6] p-3 text-sm"><div className="text-xs text-slate-500">Loan</div><div className="font-semibold text-[#1f1a2e]">₹{loanDetails.loanAmount.toLocaleString("en-IN")}</div><div className="text-xs text-slate-500">{loanDetails.city}</div></div>
                  <div className="rounded-2xl border border-[#e3efe6] p-3 text-sm"><div className="text-xs text-slate-500">Work</div><div className="font-semibold text-[#1f1a2e]">{loanDetails.employmentType}</div><div className="text-xs text-slate-500">₹{Number(loanDetails.formMonthlyIncome || 0).toLocaleString("en-IN")} / month</div></div>
                </div>
                <details className="rounded-2xl border border-[#e3efe6] p-4" open={!loanDetails.motherName || (loanDetails.employmentType === "salaried" && !loanDetails.officialEmail)}>
                  <summary className="cursor-pointer text-sm font-semibold text-[#10662A]">A few last details</summary>
                <h3 className="mb-3 mt-4 text-sm font-semibold text-[#390A5D]">
                  Personal &amp; Employment Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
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
  Mother Name *
</label>
                    <input
  type="text"
className={getInputClass("motherName")}
  placeholder="Enter mother's full name"
  value={loanDetails.motherName || ""}
  onChange={(e) =>
    updateLoanDetails("motherName", e.target.value)
  }
/>
{step2Errors.motherName && (
  <p className="text-xs text-red-500">{step2Errors.motherName}</p>
)}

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
  Official Email *
</label>
                    <input
  type="email"
className={getInputClass("officialEmail")}
  placeholder="Official / Work Email"
  value={loanDetails.officialEmail || ""}
  onChange={(e) =>
    updateLoanDetails("officialEmail", e.target.value)
  }
/>
{step2Errors.officialEmail && (
  <p className="text-xs text-red-500">{step2Errors.officialEmail}</p>
)}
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
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Company Name
                    </label>
                    <input
  type="text"
  className={getInputClass("companyName")}
  placeholder="Enter your company name"
  value={loanDetails.companyName || ""}
  onChange={(e) =>
    updateLoanDetails("companyName", e.target.value)
  }
/>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Product Type
                    </label>
                    <input
                      type="text"
                      className={`${getInputClass("")} bg-slate-100`}
                      value={loanDetails.loanType}
                      readOnly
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
                </div>

               

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Company Type
                    </label>
                    <input
                      type="text"
                      className={`${getInputClass("")} bg-slate-100`}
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
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      PAN (masked)
                    </label>
                    <input
                      type="text"
                      className={`${getInputClass("")} bg-slate-100`}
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
                      className={`${getInputClass("")} bg-slate-100`}
                      value={maskAadhaar(loanDetails.aadhaar)}
                      readOnly
                    />
                  </div>
                </div>

                </details>
                <div className="mt-6 rounded-2xl border border-[#e3efe6] p-4">
                  <h3 className="text-[15px] font-bold text-[#1f1a2e]">Documents</h3>
                  <p className="mt-1 text-xs text-slate-500">Most people share salary slips and KYC after the call. Upload now only if they are handy.</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <button type="button" aria-pressed={docMode === "later"} onClick={() => setDocMode("later")} className={`rounded-2xl border p-3 text-left text-sm ${docMode === "later" ? "border-[#10662A] bg-[#E8F7EC]" : "border-[#d8ecdd]"}`}>Expert collects them</button>
                    <button type="button" aria-pressed={docMode === "now"} onClick={() => setDocMode("now")} className={`rounded-2xl border p-3 text-left text-sm ${docMode === "now" ? "border-[#10662A] bg-[#E8F7EC]" : "border-[#d8ecdd]"}`}>Upload now</button>
                  </div>
                  {docMode === "now" && (
                  <div className="mt-4 grid gap-4 md:grid-cols-4">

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

                    {/* Income Proof */}
                    <div>
                      <div className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white/80 px-3 py-6 text-center text-xs text-slate-700">
                        <span className="mb-2 text-sm font-bold text-[#10662A]">
                          Income Proof
                        </span>
                        <p className="mb-1 text-[11px]">
                          Latest 3–6 month salary slips / ITR (PDF)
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

                    {/* Other Documents Upload */}
                    <div>
                      <div className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white/80 px-3 py-6 text-center text-xs text-slate-700">
                        <span className="mb-2 text-sm font-bold text-[#10662A]">
                          Other Documents
                        </span>
                        <p className="mb-1 text-[11px]">
                          Repayment Schedule, photo(PDF / JPG / PNG)
                        </p>

                        <input
                          name="other[]"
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
                      className={`${getInputClass("")} bg-slate-100`}
                      value={loanDetails.purpose || "—"}
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      PAN Available?
                    </label>
                    <select  defaultValue="yes">
                      <option value="">Select</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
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
                      : "Submit Personal Loan Application"}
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
                    Personal Loan Application Submitted Successfully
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
                        {loanDetails.loanType}
                      </span>{" "}
                      is saved with RupeeDial. Reference {leadId || "pending"}.
                    </span>

                    <div className="mt-2 space-y-1">
                      {selectedBanks.map((bank) => (
                        <div key={bank.id} className="flex justify-between gap-3 text-sm">
                          <span className="font-medium text-emerald-700">
                            {bank.bankName}
                          </span>
                          <span>
                            Rs {Math.round(calculateEmi(loanDetails.loanAmount, bank.interestRate, 60)).toLocaleString("en-IN")} @ {bank.interestRate}% indicative
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-2">
                      A RupeeDial specialist will call you. This form does not send the file to the bank.
                    </div>
                  </div>


                  <div className="mb-6 w-full max-w-2xl">
                    <div className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50 px-4 py-3 text-left text-xs text-emerald-900">
                      <h3 className="mb-2 text-sm font-semibold">
                        What happens next?
                      </h3>
                      <ul className="list-disc space-y-1 pl-5">
                        <li>
                          RupeeDial will review this application. Refresh the CRM leadboard to see the new card.
                        </li>
                        <li>
                          You may receive a call from the RupeeDial team. The bank is contacted only after that review.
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
                                  Rs {Math.round(calculateEmi(loanDetails.loanAmount, bank.interestRate, 60)).toLocaleString("en-IN")} @ {bank.interestRate}%
                                </span>
                              </div>
                            ))}
                          </div>

                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">Product:</span>
                          <span>{loanDetails.loanType}</span>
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
                          <span>{selectedRate}% (indicative)</span>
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
        <section className="border-t border-slate-200 bg-white py-10">
  <div className="mx-auto max-w-6xl px-4 sm:px-6">
    <div className="space-y-8 text-sm sm:text-base text-[#390A5D]">

      {/* What is Personal Loan */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
          What Is a Personal Loan?
        </h2>
        <p className="leading-relaxed">
          A personal loan is an unsecured loan where no collateral or security
          is required. The lender evaluates your income, banking behaviour,
          repayment history and credit score to decide your eligibility. Funds
          can be used for multiple purposes such as medical emergencies,
          marriage, education, travel, home renovation, business or
          consolidating high-cost debts.
        </p>
      </div>

      {/* Product Types */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
          Personal Loan Product Types Available on Rupeedial
        </h2>
        <ul className="list-disc pl-5 space-y-3 leading-relaxed">
          <li>
            <strong>Fresh Personal Loan:</strong> A new personal loan based on
            your current income, employer and credit profile.
          </li>
          <li>
            <strong>Personal Loan Top-Up:</strong> Additional loan amount over
            and above your existing personal loan from the same or another
            bank.
          </li>
          <li>
            <strong>Balance Transfer – Existing Personal Loan (BT in PL):</strong>{" "}
            Transfer your running personal loan to a new lender at a lower
            interest rate and better terms.
          </li>
          <li>
            <strong>
              Balance Transfer with Top-Up / Cash Out (BT Cash Out):
            </strong>{" "}
            Move your loan to a new bank and also get extra top-up amount
            credited to your account.
          </li>
          <li>
            <strong>
              Credit Card Outstanding to Personal Loan (CC to PL):
            </strong>{" "}
            Convert high-interest revolving credit card dues into a structured
            EMI-based personal loan.
          </li>
          <li>
            <strong>Personal Overdraft / Dropline OD (OD):</strong> Flexible
            credit line where interest is charged only on utilised amount,
            suitable for variable cash flow needs.
          </li>
        </ul>
      </div>

      {/* Why Rupeedial */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
          Why Apply Through Rupeedial?
        </h2>
        <ul className="list-disc pl-5 space-y-3 leading-relaxed">
          <li>
            <strong>Multi-bank comparison:</strong> Compare interest rates,
            EMIs, fees and processing time from leading banks and NBFCs on a
            single screen.
          </li>
          <li>
            <strong>End-to-end digital journey:</strong> From eligibility
            check to document upload and tracking, most journeys are 100%
            online.
          </li>
          <li>
            <strong>Offers matched to your profile:</strong> Banks are shortlisted
            using your income, credit profile and city. Sanction is still the
            lender’s decision.
          </li>
          <li>
            <strong>Transparent pricing:</strong> All key details such as rate
            of interest, APR, tenure and processing charges are clearly
            visible before you proceed.
          </li>
          <li>
            <strong>Dedicated support:</strong> Rupeedial team assists you
            with documentation, balance transfer, top-up requests and
            post-disbursal service.
          </li>
        </ul>
      </div>

      {/* Documents */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
          Personal Loan Documents Required
        </h2>
        <h3 className="mb-2 text-base font-semibold text-[#390A5D]">Salaried applicants</h3>
        <ul className="list-disc pl-5 space-y-3 leading-relaxed">
          <li>KYC of applicant – PAN &amp; Aadhaar</li>
          <li>Latest 3–6 months salary slips</li>
          <li>Latest 6–12 months bank statement</li>
          <li>Address proof (utility bill / rent agreement / passport / Aadhaar)</li>
          <li>Form 16, if the lender asks for it</li>
        </ul>
        <h3 className="mb-2 mt-4 text-base font-semibold text-[#390A5D]">Self-employed applicants</h3>
        <ul className="list-disc pl-5 space-y-3 leading-relaxed">
          <li>KYC of applicant – PAN &amp; Aadhaar</li>
          <li>ITR or GST returns, as the lender’s product policy requires</li>
          <li>Latest 6–12 months bank statement</li>
          <li>Address proof (utility bill / rent agreement / passport / Aadhaar)</li>
          <li>For Balance Transfer / BT Cash Out: existing loan sanction letter, repayment track and foreclosure letter</li>
        </ul>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
          Personal Loan Interest Rate &amp; Charges
        </h2>
        <p className="leading-relaxed">
          Interest rate, processing fee, tenure and foreclosure charges are set by the bank or NBFC, not by RupeeDial.
          The offer you see after the eligibility check is the lender’s offer. Compare the rate, EMI and charges on that offer before you proceed.
        </p>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
          Personal Loan Eligibility
        </h2>
        <p className="leading-relaxed">
          A lender checks income, credit score, existing EMIs and banking history. Criteria differ by bank and NBFC.
        </p>
        <h3 className="mb-2 mt-4 text-base font-semibold text-[#390A5D]">Personal Loan for Salaried Employees</h3>
        <p className="leading-relaxed">
          Salaried applicants usually share salary slips, bank statements and employment details. The lender decides the amount and tenure from that income.
        </p>
        <h3 className="mb-2 mt-4 text-base font-semibold text-[#390A5D]">Personal Loan for Self Employed</h3>
        <p className="leading-relaxed">
          Self-employed applicants usually share ITR or GST returns and bank statements. Approval depends on the lender’s policy for that profile.
        </p>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">
          How to Apply for a Personal Loan Online
        </h2>
        <ol className="list-decimal pl-5 space-y-2 leading-relaxed">
          <li>Fill the personal loan form on this page with your name, income and city.</li>
          <li>A RupeeDial specialist calls you and checks the documents the lender needs.</li>
          <li>You compare the bank and NBFC offers shared with you, including rate and EMI.</li>
          <li>The lender you choose sanctions and disburses the loan. RupeeDial does not sanction it.</li>
        </ol>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">Related pages</h2>
        <p className="leading-relaxed">
          <a className="font-semibold text-[#10662A] underline" href="/home-loan">Home loan</a>
          {" · "}
          <a className="font-semibold text-[#10662A] underline" href="/lap-loan">Loan against property</a>
          {" · "}
          <a className="font-semibold text-[#10662A] underline" href="/msme-loan">MSME loan</a>
          {" · "}
          <a className="font-semibold text-[#10662A] underline" href="/check-eligibility">Check eligibility</a>
          {" · "}
          <a className="font-semibold text-[#10662A] underline" href="/expert">Talk to an expert</a>
          {". There is no public EMI calculator route on this site. The EMI is shown on the lender’s offer after you apply."}
        </p>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#10662A] text-left sm:text-center">Important disclosure</h2>
        <p className="leading-relaxed">
          RupeeDial is a loan facilitator. It is not a bank or an NBFC and does not guarantee approval, a rate, or a disbursal time.
          The lender named on your offer decides eligibility, interest, fees and disbursal.
        </p>
      </div>

    </div>
  </div>
</section>
<section className="mt-10 bg-[#F5FFF8] py-6">
  <div className="max-w-6xl mx-auto px-4">

    <h2 className="text-xl font-bold text-[#10662A] text-center mb-4">
      Personal Loan – FAQs
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      {[
        ["What is a Personal Loan?", "A personal loan is an unsecured loan for personal needs such as medical expenses, travel, a wedding or an emergency. The lender decides eligibility and the amount."],
        ["How much personal loan can I get?", "The loan amount depends on your income, credit profile and the lender’s policy. RupeeDial does not set a fixed amount."],
        ["Is collateral required for a personal loan?", "A personal loan is generally unsecured, so the lender does not take property as collateral. The lender’s own product rules still apply."],
        ["Who decides the personal loan interest rate and EMI?", "The bank or NBFC decides the interest rate, EMI, fees and tenure. Those figures appear on the lender’s offer, not as a RupeeDial rate."],
        ["How long does personal loan disbursal take?", "Disbursal time is set by the lender after it verifies your documents. RupeeDial does not promise a fixed number of hours or days."],
        ["Is RupeeDial the lender?", "No. RupeeDial is a facilitator. The bank or NBFC on your offer sanctions the loan and sets the rate, eligibility and approval."],
      ].map(([question, answer]) => (
        <details key={question} className="bg-white border rounded-lg p-4">
          <summary className="cursor-pointer text-sm font-semibold text-[#390A5D]">
            <h3 className="inline text-sm font-semibold text-[#390A5D]">{question}</h3>
          </summary>
          <p className="mt-2 text-xs text-slate-600">{answer}</p>
        </details>
      ))}

    </div>
  </div>
</section>

      </main>
    </div>
  );
};

export default PersonalLoanPage;
