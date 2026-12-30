import {
  Briefcase,
  Building2,
  Factory,
  Globe,
  Landmark,
  Package,
  Rocket,
  Ship,
  TrendingUp,
  Wallet,
  FileText,
  Shield,
  IndianRupee,
  type LucideIcon,
} from "lucide-react";

export interface FormFieldConfig {
  name: string;
  placeholder: string;
  type?: "text" | "select";
  options?: string[];
}

export interface LoanProductConfig {
  slug: string;
  productName: string;
  seo: { title: string; description: string };
  hero: {
    badge: string;
    title: string;
    description: string;
    bullets: string[];
    ctaTitle: string;
    ctaSubtitle: string;
    trust?: { chips: string[]; credit: string; call: string };
  };
  form: {
    title: string;
    subtitle: string;
    submitLabel: string;
    successMessage: string;
    loanAmountPlaceholder?: string;
    showCompanyName?: boolean;
    extraFields?: FormFieldConfig[];
  };
  emi: {
    subtitle: string;
    defaultAmount: number;
    defaultRate: number;
    defaultTenureMonths: number;
    /** When true, the prefilled rate is an illustration, not a lender quote. */
    illustrativeRate?: boolean;
    minRate: number;
    maxRate: number;
    minTenure: number;
    maxTenure: number;
  };
  rates: {
    note: string;
    rows: { label: string; value: string }[];
  };
  whatIs: {
    title: string;
    description: string;
    cards: { title: string; description: string; icon: LucideIcon }[];
  };
  eligibility: string[];
  documents: { left: string[]; right: string[] };
  benefits: string[];
  faqs: { q: string; a: string }[];
  showEmiCalculator?: boolean;
  /** Shown under the document lists. Other pages keep the old heading. */
  documentsNote?: string;
  /** Replaces the shared “faster turnaround” line on this page only. */
  whyLine?: string;
  process?: string[];
  disclosure?: string;
  related?: { href: string; label: string }[];
}

export const additionalLoanProducts: LoanProductConfig[] = [
  {
    slug: "working-capital-loan",
    productName: "Working Capital Loan",
    seo: {
      title: "Working Capital Loan Online – Check Eligibility & Apply | RupeeDial",
      description:
        "Explore working capital finance for stock, receivables and business cash flow. RupeeDial helps you apply. The lender decides the limit and approval.",
    },
    hero: {
      badge: "Working capital finance",
      title: "Working Capital Loan for Business Cash Flow",
      description:
        "A working capital loan is short-term finance for stock, receivables and day-to-day bills. It is not a loan for buying the business itself.",
      bullets: [
        "Stock, debtors and operating bills",
        "Cash credit, overdraft or a term facility, if a lender offers it",
        "The limit follows the lender’s reading of your cash flow",
        "RupeeDial helps you apply. The lender sanctions the limit",
      ],
      trust: {
        chips: ["The lender sets the limit", "The lender decides any credit check", "Call time is not fixed"],
        credit: "A lender decides whether its credit check affects your score.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Talk through a working capital limit",
      ctaSubtitle:
        "A specialist can help you prepare the papers. The lender decides the limit.",
    },
    form: {
      title: "Apply for Working Capital Loan",
      subtitle: "Share your business details. A specialist calls to continue. The time is not fixed.",
      submitLabel: "Get Working Capital Assistance",
      successMessage:
        "Thank you! Our working capital specialist will contact you shortly.",
      extraFields: [
        {
          name: "annualTurnover",
          placeholder: "Annual Turnover (₹)",
        },
        {
          name: "businessVintage",
          placeholder: "Business Vintage",
          type: "select",
          options: ["Less than 1 year", "1–3 years", "3–5 years", "5+ years"],
        },
        {
          name: "facilityType",
          placeholder: "Facility Type",
          type: "select",
          options: ["Cash Credit (CC)", "Overdraft (OD)", "Term Working Capital"],
        },
      ],
    },
    emi: {
      subtitle: "Use this only for a term-style estimate. The prefilled rate is an illustration, not a working-capital quote.",
      defaultAmount: 2500000,
      defaultRate: 11.5,
      illustrativeRate: true,
      defaultTenureMonths: 36,
      minRate: 9,
      maxRate: 22,
      minTenure: 12,
      maxTenure: 60,
    },
    rates: {
      note: "This table does not quote a lender. Interest, fee, tenure and limit are on the sanction letter.",
      rows: [
        { label: "Interest", value: "Set by the lender on the utilised amount or the facility" },
        { label: "Tenure", value: "Set by the lender. A revolving limit and a term facility differ" },
        { label: "Fee", value: "Only if the lender’s offer lists one" },
        { label: "Limit", value: "Based on the lender’s view of cash flow and security" },
        { label: "Security", value: "The lender decides whether stock, book debts or other security is required" },
      ],
    },
    whatIs: {
      title: "What is working capital finance?",
      description:
        "Working capital finance helps businesses manage short-term funding needs without disrupting long-term investments.",
      cards: [
        {
          title: "Operational Stability",
          description: "Maintain smooth cash flow during seasonal or credit cycles.",
          icon: Wallet,
        },
        {
          title: "Inventory Funding",
          description: "Purchase raw materials and stock without blocking own funds.",
          icon: Package,
        },
        {
          title: "Business Growth",
          description: "Accept larger orders and scale operations confidently.",
          icon: TrendingUp,
        },
      ],
    },
    eligibility: [
      "A trading, manufacturing or services business that needs money for stock or bills",
      "Proprietorship, partnership, LLP or company — the lender names which entities it accepts",
      "GST and bank statements, where the lender asks for them",
      "The lender reads vintage, bureau score and security. This page does not set those cut-offs",
    ],
    documents: {
      left: [
        "KYC of promoters & business entity",
        "PAN, Aadhaar & GST registration",
        "Partnership deed / MOA-AOA / incorporation certificate",
        "Business address proof",
      ],
      right: [
        "Last 12 months bank statements",
        "ITR & financials (2–3 years)",
        "Stock, debtors & creditors statement",
        "Existing loan sanction letters (if any)",
      ],
    },
    benefits: [
      "Aimed at cash flow, not at buying a premises or a machine",
      "A revolving limit, when offered, can be drawn and repaid inside the sanctioned cap",
      "Interest treatment depends on the facility the lender actually offers",
      "RupeeDial coordinates the enquiry. It does not set or renew the limit",
    ],
    faqs: [
      {
        q: "How is a working capital loan different from a business expansion loan?",
        a: "Working capital finance is for stock, receivables and operating bills. An expansion loan is usually a term loan for a planned project. A lender may offer one, the other, or both.",
      },
      {
        q: "Who can explore a working capital facility?",
        a: "A proprietor, partnership, LLP or company can ask. The lender decides whether the business, its banking and its security fit the facility.",
      },
      {
        q: "What papers are usually asked for?",
        a: "KYC, GST if you are registered, bank statements, and a stock or debtor statement when the facility is against those assets. The lender’s list is the one that matters.",
      },
      {
        q: "Does RupeeDial promise a 24-hour call or a fixed limit?",
        a: "No. A specialist follows up, and the time is not fixed. The lender sets the limit and the approval.",
      },
    ],
    disclosure: "RupeeDial is a facilitator. It is not a bank or an NBFC, and it does not sanction working capital finance.",
    related: [
      { href: "/cash-credit", label: "Cash Credit" },
      { href: "/overdraft", label: "Overdraft" },
      { href: "/msme-loan", label: "MSME Loan" },
    ],
  },
  {
    slug: "business-loan",
    productName: "Business Loan",
    seo: {
      title: "Business Loan Online – Check Eligibility & Apply | RupeeDial",
      description:
        "Explore a business expansion loan, secured or unsecured, for a planned business need. RupeeDial helps you apply. The lender decides the offer.",
    },
    hero: {
      badge: "Business expansion loan",
      title: "Business Loan for Expansion",
      description:
        "A business loan is usually a term loan for a planned use such as a new outlet, equipment or marketing. It is separate from a working-capital limit for daily bills.",
      bullets: [
        "Expansion, setup or another stated business purpose",
        "Secured and unsecured options exist. The lender chooses which to offer",
        "No amount on this page is a sanctioned limit",
        "RupeeDial helps you apply. It does not disburse the loan",
      ],
      trust: {
        chips: ["The lender sets the rate", "Secured or unsecured is the lender’s choice", "Call time is not fixed"],
        credit: "A lender decides whether its credit check affects your score.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Prepare a business loan enquiry",
      ctaSubtitle: "Tell a specialist the purpose. The lender decides whether an unsecured or a secured loan fits.",
    },
    form: {
      title: "Apply for Business Loan",
      subtitle: "Tell us about your business — get expert-guided bank matching.",
      submitLabel: "Get Business Loan Offers",
      successMessage: "Thank you! Our business loan expert will reach out shortly.",
      extraFields: [
        {
          name: "businessType",
          placeholder: "Business Type",
          type: "select",
          options: [
            "Manufacturing",
            "Trading",
            "Services",
            "Retail",
            "Other",
          ],
        },
        {
          name: "annualTurnover",
          placeholder: "Annual Turnover (₹)",
        },
        {
          name: "gstNumber",
          placeholder: "GST Number (if registered)",
        },
      ],
    },
    emi: {
      subtitle: "The prefilled rate is an illustration for the EMI maths. It is not a business-loan quote.",
      defaultAmount: 3000000,
      defaultRate: 13,
      illustrativeRate: true,
      defaultTenureMonths: 48,
      minRate: 10,
      maxRate: 24,
      minTenure: 12,
      maxTenure: 84,
    },
    rates: {
      note: "This table does not quote a business loan. Rate, fee, tenure and amount come from the lender.",
      rows: [
        { label: "Interest", value: "Set by the lender" },
        { label: "Tenure", value: "Set by the lender for that purpose" },
        { label: "Fee", value: "Only if the lender’s offer lists one" },
        { label: "Amount", value: "Set by the lender from your financials and any security" },
        { label: "Security", value: "Unsecured or secured — the lender decides" },
      ],
    },
    whatIs: {
      title: "What is a Business Loan?",
      description:
        "A business loan provides lump-sum funding for planned expenses, repayable in EMIs over a fixed tenure.",
      cards: [
        {
          title: "Expand Operations",
          description: "Open new branches, hire staff or enter new markets.",
          icon: Building2,
        },
        {
          title: "No Equity Dilution",
          description: "Grow without giving up ownership unlike investors.",
          icon: Briefcase,
        },
        {
          title: "Flexible Use",
          description: "Use for marketing, tech, inventory or consolidation.",
          icon: IndianRupee,
        },
      ],
    },
    eligibility: [
      "A registered proprietorship, partnership, LLP or company with a stated use for the funds",
      "Turnover, profit and bureau score are read by the lender. This page does not set a cutoff",
      "GST is asked for by many lenders. Whether it is required is the lender’s rule",
      "A co-applicant or security may be asked for. That is not decided here",
    ],
    documents: {
      left: [
        "Applicant & co-applicant KYC",
        "Business PAN & GST certificate",
        "Constitution proof (Shop Act, LLP deed, etc.)",
        "Ownership proof of residence & office",
      ],
      right: [
        "12 months bank statements (all accounts)",
        "ITR with computation (2–3 years)",
        "GST returns (if applicable)",
        "Existing loan account statements",
      ],
    },
    benefits: [
      "For a planned expansion or business expense, not for daily stock funding",
      "You can ask about an unsecured business loan. The lender decides if one is available",
      "Balance transfer is a separate request. The new lender sets the terms",
      "RupeeDial stays with the enquiry until the lender takes a decision",
    ],
    faqs: [
      {
        q: "Can I explore an unsecured business loan?",
        a: "Yes, you can ask. Some lenders offer one from banking and bureau data. Others want security. This page does not promise an unsecured loan.",
      },
      {
        q: "Is there a fixed business loan amount?",
        a: "No. There is no ₹50 lakh or ₹10 crore figure on this page. The lender sets the amount.",
      },
      {
        q: "Who can apply?",
        a: "Proprietors, partnerships, LLPs and companies can send an enquiry. The lender decides who it will consider.",
      },
      {
        q: "How does the application move?",
        a: "You share the business details, a specialist checks the papers the lender wants, and the lender issues or declines an offer.",
      },
    ],
    disclosure: "RupeeDial is a facilitator. It is not a bank or an NBFC, and it does not sanction business loans.",
    related: [
      { href: "/msme-loan", label: "MSME Loan" },
      { href: "/working-capital-loan", label: "Working Capital Loan" },
      { href: "/machinery-loan", label: "Machinery Loan" },
    ],
  },
  {
    slug: "startup-business-loan",
    productName: "Startup Business Loan",
    seo: {
      title: "Startup Business Loan Online – Check Eligibility & Apply | RupeeDial",
      description:
        "Explore a loan for a new business and other startup funding options a lender may consider. RupeeDial helps you apply. The lender decides.",
    },
    hero: {
      badge: "Loan for a new business",
      title: "Startup Business Loan for a New Venture",
      description:
        "A startup business loan is credit for a new or early business. It is not an investment, and RupeeDial does not introduce equity investors on this page.",
      bullets: [
        "For a new or early business, not an established working-capital limit",
        "A lender may look at a plan, founder profile or a scheme",
        "DPIIT or a scheme is useful only when that lender asks for it",
        "RupeeDial helps you apply. It does not fund the startup",
      ],
      trust: {
        chips: ["This is a loan enquiry", "Not equity or investor credit", "Call time is not fixed"],
        credit: "A lender decides whether its credit check affects your score.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Start a new-business loan enquiry",
      ctaSubtitle: "Share the stage of the venture. The lender decides whether a loan is possible.",
    },
    form: {
      title: "Apply for Startup Business Loan",
      subtitle: "Share your startup profile. A specialist explains which lender may look at it.",
      submitLabel: "Get Startup Loan Guidance",
      successMessage:
        "Thank you! Our startup finance advisor will contact you soon.",
      extraFields: [
        {
          name: "startupStage",
          placeholder: "Startup Stage",
          type: "select",
          options: ["Idea / Prototype", "Early Revenue", "Growth", "Scale-up"],
        },
        {
          name: "industry",
          placeholder: "Industry (IT, Manufacturing, D2C, etc.)",
        },
        {
          name: "dpiitRegistered",
          placeholder: "DPIIT Registered?",
          type: "select",
          options: ["Yes", "No", "Applied"],
        },
      ],
    },
    emi: {
      subtitle: "The prefilled rate is an illustration for a term-loan estimate. It is not startup funding terms.",
      defaultAmount: 1500000,
      defaultRate: 12,
      illustrativeRate: true,
      defaultTenureMonths: 48,
      minRate: 8,
      maxRate: 20,
      minTenure: 12,
      maxTenure: 72,
    },
    rates: {
      note: "This table does not quote startup funding. A scheme rate, if any, is published by that scheme and confirmed by the lender.",
      rows: [
        { label: "Interest", value: "Set by the lender or the scheme it uses" },
        { label: "Tenure", value: "Set by the lender" },
        { label: "Fee", value: "Only if the offer or the scheme lists one" },
        { label: "Amount", value: "Set by the lender from the plan and the profile" },
        { label: "Security", value: "The lender or the scheme decides" },
      ],
    },
    whatIs: {
      title: "What is a Startup Business Loan?",
      description:
        "Startup loans help founders fund product development, hiring, marketing and early operations before profitability stabilizes.",
      cards: [
        {
          title: "Launch Faster",
          description: "Access capital without waiting for profitability.",
          icon: Rocket,
        },
        {
          title: "Scheme Benefits",
          description: "Leverage government credit guarantee & subsidy programs.",
          icon: Shield,
        },
        {
          title: "Expert Mentorship",
          description: "RupeeDial guides on lender selection and documentation.",
          icon: FileText,
        },
      ],
    },
    eligibility: [
      "A founder with a registered entity, or a plan to register one if the lender requires it",
      "KYC and a short note on what the money is for",
      "A scheme such as Mudra or CGTMSE is a separate product. It is not automatic with this enquiry",
      "Any promoter contribution is the scheme’s or the lender’s rule, not a figure set here",
    ],
    documents: {
      left: [
        "Founder PAN, Aadhaar & address proof",
        "Company incorporation / LLP agreement",
        "DPIIT certificate (if available)",
        "Business plan or project report",
      ],
      right: [
        "Bank statements (6–12 months)",
        "ITR of promoters (if filed)",
        "Pitch deck or revenue proof (if any)",
        "MOU / contracts / purchase orders (if any)",
      ],
    },
    benefits: [
      "Focused on a loan for a new business, not on selling equity",
      "A specialist can point you to a lender or a named scheme page",
      "Documents are collected for that lender’s checklist",
      "RupeeDial does not promise investor-linked credit or a sanction",
    ],
    faqs: [
      {
        q: "Can a new business apply before it has revenue?",
        a: "You can send an enquiry. Whether a lender looks at a plan without revenue is that lender’s decision.",
      },
      {
        q: "Is this the same as startup equity funding?",
        a: "No. This page is about a loan. It does not offer investment or investor-linked credit.",
      },
      {
        q: "Do I need DPIIT registration?",
        a: "Only if the lender or the scheme you choose asks for it. It is not a condition of sending this enquiry.",
      },
      {
        q: "Where do government schemes sit?",
        a: "Mudra, CGTMSE and Stand-Up India have their own pages and their own rules. This enquiry does not enrol you in them.",
      },
    ],
    disclosure: "RupeeDial is a facilitator. It is not a bank, an NBFC or an investor, and it does not sanction a startup loan.",
    related: [
      { href: "/business-loan", label: "Business Loan" },
      { href: "/mudra-loan", label: "Mudra Loan" },
      { href: "/pmegp-loan", label: "PMEGP Loan" },
    ],
  },
  {
    slug: "cgtmse-loan",
    productName: "CGTMSE Loan",
    seo: {
      title: "CGTMSE Loan Online – Collateral-Free MSME Guarantee | RupeeDial",
      description:
        "Explore a CGTMSE credit guarantee for a micro or small enterprise. RupeeDial helps you apply to a member bank. The bank sanctions. CGTMSE covers part of a default, not the whole loan.",
    },
    hero: {
      badge: "MSME credit guarantee",
      title: "CGTMSE Loan for Collateral-Free MSME Credit",
      description:
        "CGTMSE is a guarantee for credit that a member bank gives a micro or small enterprise. It is not a loan from RupeeDial, and it is not a promise that the bank will sanction.",
      bullets: [
        "For micro and small enterprises, through a member lending institution",
        "The covered facility is without collateral or a third-party guarantee, unless the bank uses hybrid security",
        "The ceiling depends on the type of lender. It is not one number for every bank",
        "RupeeDial helps you apply. The bank decides",
      ],
      trust: {
        chips: ["The bank sanctions", "CGTMSE is a guarantee, not the loan", "Call time is not fixed"],
        credit: "The bank decides what it checks before sanction.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Ask about a CGTMSE-linked facility",
      ctaSubtitle: "A specialist can point you to a member bank. Cover and sanction follow that bank and the scheme.",
    },
    form: {
      title: "Apply for CGTMSE Loan",
      subtitle: "Check if your MSME qualifies for guarantee-backed credit.",
      submitLabel: "Check CGTMSE Eligibility",
      successMessage:
        "Thank you! We will guide you on CGTMSE-eligible bank options.",
      extraFields: [
        {
          name: "msmeCategory",
          placeholder: "MSME Category",
          type: "select",
          options: ["Micro", "Small", "Medium"],
        },
        {
          name: "udyamNumber",
          placeholder: "Udyam Registration Number",
        },
        {
          name: "loanPurpose",
          placeholder: "Loan Purpose",
          type: "select",
          options: [
            "Term Loan",
            "Working Capital",
            "Both",
          ],
        },
      ],
    },
    emi: {
      subtitle: "This rate is an illustration so the calculator can run. It is not a CGTMSE quote.",
      defaultAmount: 2000000,
      defaultRate: 10.5,
      illustrativeRate: true,
      defaultTenureMonths: 60,
      minRate: 8,
      maxRate: 16,
      minTenure: 12,
      maxTenure: 84,
    },
    rates: {
      note: "CGTMSE’s scheme document updated on 1 April 2025 sets the ceiling by lender type. The interest rate is the bank’s. The guarantee is a share of the amount in default, not a sanction of the full loan.",
      rows: [
        { label: "Interest", value: "Set by the member bank" },
        { label: "Ceiling for public, private and foreign banks and select FIs", value: "Credit facility not exceeding ₹10 crore" },
        { label: "Ceiling for SFBs, RRBs, state FIs and co-operative banks", value: "Not exceeding ₹200 lakh" },
        { label: "Ceiling for microfinance institutions", value: "Not exceeding ₹50 lakh" },
        { label: "Security", value: "The covered part is without collateral or a third-party guarantee. Hybrid security can cover only the unsecured part" },
      ],
    },
    whatIs: {
      title: "What is CGTMSE?",
      description:
        "CGTMSE was set up to share the default risk on credit that a member institution gives a micro or small enterprise.",
      cards: [
        {
          title: "No Collateral Burden",
          description: "The covered facility does not need collateral or a third-party guarantee. The bank can still decline the loan.",
          icon: Shield,
        },
        {
          title: "Wider Bank Access",
          description: "Multiple PSU and private banks participate as MLIs.",
          icon: Landmark,
        },
        {
          title: "MSME Empowerment",
          description: "Designed for manufacturing and service MSME units.",
          icon: Factory,
        },
      ],
    },
    eligibility: [
      "A micro or small enterprise seeking a facility from a CGTMSE member institution",
      "The activity has to be one the scheme covers. Trading is included on the official FAQ",
      "The borrower should not already be in default, as the bank’s own rule will also apply",
      "Medium enterprises are not described as the scheme’s borrowers in the April 2025 document",
    ],
    documents: {
      left: [
        "Udyam registration certificate",
        "KYC of promoters & entity",
        "Business PAN & GST",
        "Project report for new units",
      ],
      right: [
        "Financial statements / ITR",
        "Bank statements (12 months)",
        "Board resolution / partnership letter",
        "Existing loan details (if any)",
      ],
    },
    benefits: [
      "A member bank can seek cover on an eligible facility",
      "Term loans and working capital can both be covered when the scheme allows",
      "Hybrid security leaves only the unsecured part eligible, up to the ceiling",
      "RupeeDial does not issue the guarantee",
    ],
    faqs: [
      {
        q: "Is CGTMSE loan completely without security?",
        a: "The April 2025 scheme document says the covered facility is without collateral or a third-party guarantee. A bank may still take primary security such as stock or machinery, and hybrid security splits the facility.",
      },
      {
        q: "What guarantee ceiling applies from 1 April 2025?",
        a: "No. From 1 April 2025 the ceiling is ₹10 crore for public, private and foreign banks and select institutions, ₹200 lakh for small finance banks, regional rural banks, state institutions and co-operative banks, and ₹50 lakh for microfinance institutions.",
      },
      {
        q: "Does the guarantee mean the bank must sanction?",
        a: "No. The bank sanctions first. CGTMSE then covers a share of the amount in default if the account is covered. It does not pay the borrower the loan.",
      },
      {
        q: "How do you apply?",
        a: "Through a member lending institution. This form is an enquiry. RupeeDial does not register the guarantee.",
      },
    ],
    disclosure: "RupeeDial is a facilitator. It does not give the guarantee and it does not sanction the loan.",
    related: [
      { href: "/msme-loan", label: "MSME Loan" },
      { href: "/mudra-loan", label: "Mudra Loan" },
      { href: "/pmegp-loan", label: "PMEGP Loan" },
    ],
  },
  {
    slug: "pmegp-loan",
    productName: "PMEGP Loan",
    seo: {
      title: "PMEGP Loan Online – Subsidy for a New Micro Enterprise | RupeeDial",
      description:
        "Explore a PMEGP loan and margin-money subsidy for a new non-farm micro enterprise. RupeeDial helps you apply. KVIC routes the subsidy and the bank sanctions.",
    },
    hero: {
      badge: "PMEGP subsidy",
      title: "PMEGP Loan for a New Micro Enterprise",
      description:
        "PMEGP is a credit-linked subsidy for a new micro enterprise in the non-farm sector. The subsidy is not automatic. The bank sanctions the loan, and KVIC routes the margin money.",
      bullets: [
        "New manufacturing project up to ₹50 lakh, or business/service up to ₹20 lakh",
        "General subsidy is 15% urban and 25% rural. Special category is 25% urban and 35% rural",
        "Own contribution is 10% for general and 5% for the special category",
        "RupeeDial helps with the enquiry. It does not release the subsidy",
      ],
      trust: {
        chips: ["The bank sanctions", "KVIC routes the subsidy", "Call time is not fixed"],
        credit: "The bank decides what it checks before sanction.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Prepare a PMEGP enquiry",
      ctaSubtitle: "A specialist can explain the portal and the bank step. The subsidy still depends on the scheme and the bank.",
    },
    form: {
      title: "Apply for PMEGP Loan",
      subtitle: "Share project details for PMEGP eligibility assessment.",
      submitLabel: "Get PMEGP Application Help",
      successMessage:
        "Thank you! Our PMEGP specialist will guide you on next steps.",
      extraFields: [
        {
          name: "projectCost",
          placeholder: "Total Project Cost (₹)",
        },
        {
          name: "category",
          placeholder: "Applicant Category",
          type: "select",
          options: ["General", "Special (SC/ST/OBC/Minority/Women/Ex-Servicemen)", "Hill / Border Area"],
        },
        {
          name: "sector",
          placeholder: "Sector",
          type: "select",
          options: ["Manufacturing", "Service"],
        },
      ],
    },
    emi: {
      subtitle: "The prefilled rate is an illustration. It is not the PMEGP bank rate.",
      defaultAmount: 1000000,
      defaultRate: 9.5,
      illustrativeRate: true,
      defaultTenureMonths: 60,
      minRate: 7,
      maxRate: 14,
      minTenure: 36,
      maxTenure: 84,
    },
    rates: {
      note: "Figures below are from the Ministry of MSME PMEGP page for a new unit. An older guideline PDF on the same site still shows the previous ₹25 lakh and ₹10 lakh ceilings. The bank and KVIC apply the rule in force.",
      rows: [
        { label: "New manufacturing project", value: "Up to ₹50 lakh" },
        { label: "New business or service project", value: "Up to ₹20 lakh" },
        { label: "General category", value: "Own contribution 10%. Subsidy 15% urban, 25% rural" },
        { label: "Special category", value: "Own contribution 5%. Subsidy 25% urban, 35% rural" },
        { label: "Interest", value: "Set by the bank. This page does not quote a rate" },
      ],
    },
    whatIs: {
      title: "What is PMEGP?",
      description:
        "PMEGP is the ministry’s credit-linked subsidy for a new non-farm micro enterprise. KVIC is the national nodal agency.",
      cards: [
        {
          title: "Capital Subsidy",
          description: "Government contributes margin money to reduce loan burden.",
          icon: IndianRupee,
        },
        {
          title: "New Enterprise Focus",
          description: "For first-time entrepreneurs setting up new units.",
          icon: Rocket,
        },
        {
          title: "Wide Sector Coverage",
          description: "Manufacturing and service activities across India.",
          icon: Factory,
        },
      ],
    },
    eligibility: [
      "Any individual above 18, as the ministry page states. There is no income ceiling on that page",
      "Projects above ₹10 lakh in manufacturing, or above ₹5 lakh in business or service, need at least an VIII standard pass",
      "A unit that has already taken a government subsidy for the same activity is not eligible for a new PMEGP unit",
      "An existing PMEGP, REGP or Mudra unit may be eligible for a second loan. That is a separate limit",
    ],
    documents: {
      left: [
        "Aadhaar, PAN & category certificate (if applicable)",
        "Project report / DPR",
        "Quotations for machinery & equipment",
        "Site / address proof",
      ],
      right: [
        "Education certificate",
        "Caste / special category certificate (if applicable)",
        "Passport size photographs",
        "Any prior experience certificates",
      ],
    },
    benefits: [
      "A new non-farm micro enterprise, not a personal loan",
      "Margin money is a scheme subsidy. It is released only if the scheme and the bank clear it",
      "The bank funds the balance of the project",
      "The official application is on the PMEGP e-portal",
      "RupeeDial does not approve the project",
    ],
    faqs: [
      {
        q: "Can existing businesses apply for PMEGP?",
        a: "A new PMEGP unit is for someone who has not already taken a government subsidy for that activity. An existing PMEGP, REGP or Mudra unit can ask for a second loan. The ministry page caps that upgrade at ₹1 crore in manufacturing and ₹25 lakh in business or service, with 15% subsidy, or 20% in the North East and hill states.",
      },
      {
        q: "Is the subsidy guaranteed once you apply here?",
        a: "No. You apply on the PMEGP portal. The bank sanctions the loan. KVIC routes the margin money after the scheme’s own checks.",
      },
      {
        q: "Which banks sanction PMEGP?",
        a: "The ministry page names scheduled commercial banks, and the state route includes KVIC, KVIB, DIC and banks. The financing bank still has to agree.",
      },
      {
        q: "Does PMEGP itself remove collateral?",
        a: "The ministry page does not say every PMEGP loan is collateral-free. Security, if any, is the bank’s decision. CGTMSE is a different scheme.",
      },
    ],
    disclosure: "RupeeDial is a facilitator. It does not sanction PMEGP loans and it does not release the subsidy.",
    related: [
      { href: "/mudra-loan", label: "Mudra Loan" },
      { href: "/cgtmse-loan", label: "CGTMSE Loan" },
      { href: "/startup-business-loan", label: "Startup Business Loan" },
    ],
  },
  {
    slug: "standup-india",
    productName: "Stand-Up India",
    seo: {
      title: "Stand-Up India Loan Online – Women, SC and ST Enterprises | RupeeDial",
      description:
        "Explore a Stand-Up India loan for a greenfield enterprise by a woman or an SC or ST entrepreneur. RupeeDial helps you apply. The bank sanctions.",
    },
    hero: {
      badge: "Women, SC and ST enterprises",
      title: "Stand-Up India Loan for a Greenfield Enterprise",
      description:
        "Stand-Up India is a bank loan for a new greenfield enterprise by a woman, Scheduled Caste or Scheduled Tribe entrepreneur. It is not a subsidy, and RupeeDial does not sanction it.",
      bullets: [
        "The 11 November 2026 Cabinet note continues the scheme to 31 March 2031",
        "Loan above ₹10 lakh and up to ₹1 crore, and up to 85% of project cost",
        "Manufacturing, services, trading or an agriculture-allied activity",
        "Credit guarantee cover of 85% of the loan, as that note states. The bank still decides",
      ],
      trust: {
        chips: ["The bank sanctions", "This is not a subsidy", "Call time is not fixed"],
        credit: "The bank decides what it checks before sanction.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Prepare a Stand-Up India enquiry",
      ctaSubtitle: "A specialist can help with the project note. The scheduled commercial bank decides the sanction.",
    },
    form: {
      title: "Apply for Stand-Up India Loan",
      subtitle: "Share greenfield project details for scheme assessment.",
      submitLabel: "Get Stand-Up India Guidance",
      successMessage:
        "Thank you! Our scheme specialist will contact you regarding Stand-Up India.",
      extraFields: [
        {
          name: "promoterCategory",
          placeholder: "Promoter Category",
          type: "select",
          options: ["Women", "SC/ST", "Women + SC/ST Joint"],
        },
        {
          name: "activityType",
          placeholder: "Activity Type",
          type: "select",
          options: ["Manufacturing", "Services", "Trading"],
        },
        {
          name: "projectCost",
          placeholder: "Total Project Cost (₹)",
        },
      ],
    },
    emi: {
      subtitle: "The prefilled rate is an illustration. It is not the bank’s Stand-Up India rate.",
      defaultAmount: 5000000,
      defaultRate: 10,
      illustrativeRate: true,
      defaultTenureMonths: 84,
      minRate: 8,
      maxRate: 15,
      minTenure: 36,
      maxTenure: 120,
    },
    rates: {
      note: "The loan band and 85% figures are from the Cabinet decision of 11 November 2026. The older Department of Financial Services page also described a 7-year repayment and a borrower contribution. Those older terms are not repeated here.",
      rows: [
        { label: "Who", value: "A woman, Scheduled Caste or Scheduled Tribe entrepreneur, for a new greenfield enterprise" },
        { label: "Loan", value: "Above ₹10 lakh and up to ₹1 crore, and up to 85% of project cost" },
        { label: "Activity", value: "Manufacturing, services, trading or agriculture-allied" },
        { label: "Guarantee", value: "85% of the loan amount, with a standard guarantee fee of 0.50%, as the Cabinet note states" },
        { label: "Interest", value: "Set by the bank. This page does not quote a rate" },
      ],
    },
    whatIs: {
      title: "What is Stand-Up India?",
      description:
        "Stand-Up India is a bank-credit scheme for a first enterprise by a woman or an SC or ST entrepreneur. The Cabinet continued it on 11 November 2026.",
      cards: [
        {
          title: "Inclusive Entrepreneurship",
          description: "Targets under-represented segments in industry ownership.",
          icon: Briefcase,
        },
        {
          title: "Greenfield Focus",
          description: "First-time venture in manufacturing, services or trading.",
          icon: Building2,
        },
        {
          title: "Handholding Support",
          description: "Connects with SIDBI, NABARD and Dalit Indian Chamber networks.",
          icon: Shield,
        },
      ],
    },
    eligibility: [
      "A woman, Scheduled Caste or Scheduled Tribe entrepreneur setting up a new greenfield enterprise",
      "Manufacturing, services, trading or an agriculture-allied activity",
      "For a non-individual enterprise, the older scheme rule was 51% ownership by an eligible promoter. Confirm the current form with the bank",
      "The bank applies its own credit check. This page does not clear a default record",
    ],
    documents: {
      left: [
        "KYC & category proof (woman / SC/ST)",
        "Detailed project report",
        "Company registration documents",
        "Quotations & estimates",
      ],
      right: [
        "CIBIL report of promoters",
        "Net worth statement",
        "Site lease / ownership documents",
        "Experience certificates (if any)",
      ],
    },
    benefits: [
      "For a new enterprise, not an existing one",
      "The loan can be a composite facility or a term loan, as the Cabinet note says",
      "Guarantee cover is part of the scheme. It is not a sanction",
      "Handholding is through the bank and standupmitra.in",
      "RupeeDial does not approve the project",
    ],
    faqs: [
      {
        q: "Can trading businesses get Stand-Up India loan?",
        a: "The Cabinet note includes trading, with manufacturing, services and agriculture-allied activity. The bank still has to accept the project.",
      },
      {
        q: "Is this only for manufacturing?",
        a: "No. Manufacturing, services, trading and agriculture-allied activity are named in the 11 November 2026 note.",
      },
      {
        q: "Who must own the enterprise?",
        a: "The borrower is a woman or an SC or ST entrepreneur. For a firm or company, confirm the current ownership rule with the bank before you apply.",
      },
      {
        q: "How is it different from PMEGP?",
        a: "Stand-Up India is a bank loan and a credit guarantee for a larger greenfield enterprise. PMEGP is a margin-money subsidy for a smaller new micro unit.",
      },
    ],
    disclosure: "RupeeDial is a facilitator. It does not sanction Stand-Up India loans and it does not give the guarantee.",
    related: [
      { href: "/pmegp-loan", label: "PMEGP Loan" },
      { href: "/cgtmse-loan", label: "CGTMSE Loan" },
      { href: "/msme-loan", label: "MSME Loan" },
    ],
  },
  {
    slug: "subsidy-linked-msme",
    productName: "Subsidy Linked MSME",
    seo: {
      title: "MSME Subsidy Schemes Online – Check What May Apply | RupeeDial",
      description:
        "Explore government subsidy for an MSME and subsidy-linked business finance. RupeeDial helps you ask. The scheme and the lender decide the benefit. No rate is promised here.",
    },
    hero: {
      badge: "MSME subsidy schemes",
      title: "MSME Subsidy Schemes with Business Finance",
      description:
        "Some MSME loans can sit next to a government subsidy. The subsidy, the percentage and the eligibility change by scheme and by state. This page does not promise one benefit.",
      bullets: [
        "A map of scheme types, not a single subsidy rate",
        "PMEGP is one named margin-money scheme. It has its own page",
        "A state industrial policy can differ from a central scheme",
        "RupeeDial helps you ask. It does not approve a subsidy",
      ],
      trust: {
        chips: ["No single subsidy rate", "The scheme decides", "Call time is not fixed"],
        credit: "The lender decides what it checks.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Ask which MSME subsidy may fit",
      ctaSubtitle: "Tell us the state and the project. A specialist names the scheme to check. The benefit is not guaranteed.",
    },
    form: {
      title: "Check Subsidy Linked MSME Options",
      subtitle: "Tell us your state, sector and project for scheme matching.",
      submitLabel: "Get Subsidy & Loan Guidance",
      successMessage:
        "Thank you! We will share eligible subsidy-linked MSME options.",
      extraFields: [
        {
          name: "state",
          placeholder: "State",
        },
        {
          name: "schemeInterest",
          placeholder: "Scheme Interest",
          type: "select",
          options: [
            "Interest Subvention",
            "Capital Investment Subsidy",
            "Technology Upgradation",
            "Not Sure – Need Guidance",
          ],
        },
        {
          name: "sector",
          placeholder: "Industry / Sector",
        },
      ],
    },
    emi: {
      subtitle: "The prefilled rate is an illustration. It is not a subsidised interest rate.",
      defaultAmount: 2500000,
      defaultRate: 9,
      illustrativeRate: true,
      defaultTenureMonths: 60,
      minRate: 7,
      maxRate: 16,
      minTenure: 12,
      maxTenure: 84,
    },
    rates: {
      note: "There is no single MSME subsidy. Do not treat the calculator rate as a scheme rate. Check the named scheme page or the state notification.",
      rows: [
        { label: "Interest", value: "Set by the lender" },
        { label: "PMEGP margin money", value: "See the PMEGP page. It is not every MSME loan" },
        { label: "CGTMSE", value: "A credit guarantee, not a cash subsidy. See the CGTMSE page" },
        { label: "State subsidy", value: "Set by that state’s current industrial policy" },
        { label: "Fee", value: "Only if the lender’s offer lists one" },
      ],
    },
    whatIs: {
      title: "What are Subsidy Linked MSME Loans?",
      description:
        "A subsidy-linked MSME loan is an ordinary bank facility plus a separate government scheme. The scheme has its own form, ceiling and approval.",
      cards: [
        {
          title: "Lower Effective Cost",
          description: "A cleared subsidy can reduce interest or project cost. Clearance is not part of this enquiry.",
          icon: IndianRupee,
        },
        {
          title: "Policy Aligned Growth",
          description: "Supports Make in India, export and employment goals.",
          icon: TrendingUp,
        },
        {
          title: "Scheme Navigation",
          description: "RupeeDial maps central + state benefits to your profile.",
          icon: FileText,
        },
      ],
    },
    eligibility: [
      "Depends on the named scheme. There is no common eligibility for every subsidy",
      "Udyam registration is required by many central schemes. Confirm it on that scheme",
      "A state scheme can add investment, employment or location rules",
      "A past default or a used subsidy can block a new claim. The department decides",
    ],
    documents: {
      left: [
        "Udyam & incorporation documents",
        "Project report with subsidy component",
        "KYC of promoters",
        "Proof of category (if special scheme)",
      ],
      right: [
        "Financials & ITR",
        "Bank statements",
        "Machinery / civil quotations",
        "Previous subsidy utilization certificate (if any)",
      ],
    },
    benefits: [
      "One place to separate a bank loan from a government subsidy",
      "Points you to PMEGP or CGTMSE when that is the real scheme",
      "Does not quote a capital-subsidy percentage",
      "The lender’s offer and the scheme letter are the only approvals",
      "RupeeDial does not file the subsidy on your behalf from this form",
    ],
    faqs: [
      {
        q: "Can subsidy be claimed after loan disbursal?",
        a: "Some schemes want the application before you buy the asset. Others have a different clock. Read that scheme. This page does not set the date.",
      },
      {
        q: "Is there one MSME subsidy in every state?",
        a: "No. Central schemes such as PMEGP are national. A state incentive follows that state’s notification.",
      },
      {
        q: "Does a subsidy remove the need for security?",
        a: "No. Security is the lender’s rule unless a separate guarantee scheme, such as CGTMSE, covers the facility.",
      },
      {
        q: "How long does a subsidy take?",
        a: "This page does not give a number of months. The scheme’s own timeline applies.",
      },
    ],
    disclosure: "RupeeDial is a facilitator. It does not approve an MSME subsidy and it does not sanction the loan.",
    related: [
      { href: "/pmegp-loan", label: "PMEGP Loan" },
      { href: "/cgtmse-loan", label: "CGTMSE Loan" },
      { href: "/msme-loan", label: "MSME Loan" },
    ],
  },
  {
    slug: "export-finance",
    productName: "Export Finance",
    seo: {
      title: "Export Finance Online – Pre-Shipment and Post-Shipment | RupeeDial",
      description:
        "Explore export finance, including pre-shipment and post-shipment credit. RupeeDial helps you apply. The bank decides the limit, the currency and the sanction.",
    },
    hero: {
      badge: "Export finance",
      title: "Export Finance for Pre-Shipment and Post-Shipment",
      description:
        "Export finance covers the gap between making the goods and receiving the buyer’s payment. Pre-shipment credit is before the goods leave. Post-shipment credit is after they leave, until the proceeds come in.",
      bullets: [
        "Pre-shipment credit against an export order or a letter of credit",
        "Post-shipment credit against the export bill",
        "The bank sets the currency, the margin and the limit",
        "RupeeDial does not sanction the facility",
      ],
      trust: {
        chips: ["The bank sanctions", "No rate is quoted here", "Call time is not fixed"],
        credit: "The bank decides what it checks.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Ask about export finance",
      ctaSubtitle: "A specialist can explain pre-shipment and post-shipment credit. The bank still decides.",
    },
    form: {
      title: "Apply for Export Finance",
      subtitle: "Share export turnover and buyer details for facility structuring.",
      submitLabel: "Get Export Finance Assistance",
      successMessage:
        "Thank you. A specialist will call. The time is not fixed.",
      loanAmountPlaceholder: "Facility Limit Required (₹)*",
      extraFields: [
        {
          name: "exportTurnover",
          placeholder: "Annual Export Turnover (₹)",
        },
        {
          name: "buyerCountry",
          placeholder: "Main Buyer Country",
        },
        {
          name: "productType",
          placeholder: "Facility Type",
          type: "select",
          options: [
            "Pre-Shipment Credit",
            "Post-Shipment Credit",
            "Bill Discounting",
            "Export LC",
          ],
        },
      ],
    },
    emi: {
      subtitle: "The prefilled rate is an illustration. It is not an export-credit quote.",
      defaultAmount: 5000000,
      defaultRate: 9.5,
      illustrativeRate: true,
      defaultTenureMonths: 6,
      minRate: 7,
      maxRate: 14,
      minTenure: 1,
      maxTenure: 12,
    },
    rates: {
      note: "This page does not quote an export-credit rate or a fee. The bank sets both for the shipment and the currency.",
      rows: [
        { label: "Pre-shipment", value: "Credit before the goods are shipped" },
        { label: "Post-shipment", value: "Credit after shipment, until the proceeds come in" },
        { label: "Interest", value: "Set by the bank. Not quoted here" },
        { label: "Fee", value: "Only if the bank’s offer lists one" },
        { label: "Security", value: "Set by the bank. It may include the order, the bill or other cover" },
      ],
    },
    whatIs: {
      title: "What is export finance?",
      description:
        "Export finance is bank credit for an exporter. It is not a working-capital loan for local stock, and it is not a letter of credit by itself.",
      cards: [
        {
          title: "Pre-Shipment Funding",
          description: "Fund raw material and production before goods ship.",
          icon: Package,
        },
        {
          title: "Post-Shipment Credit",
          description: "Finance receivables until export proceeds are realized.",
          icon: Ship,
        },
        {
          title: "Separate from an LC",
          description: "A letter of credit is a payment instrument. It has its own page.",
          icon: Globe,
        },
      ],
    },
    eligibility: [
      "An exporter the bank will consider. Many banks ask for an IEC. Confirm that with the bank",
      "An export order, a contract, or a letter of credit the bank accepts",
      "The bank applies FEMA and its own credit check",
      "This page does not clear a buyer or a credit record",
    ],
    documents: {
      left: [
        "IEC, PAN, GST & KYC",
        "Export order / PI / contract copy",
        "Shipping documents (invoice, packing list, BL/AWB)",
        "LC or buyer credit terms (if applicable)",
      ],
      right: [
        "Bank statements & export realization history",
        "Financial statements",
        "Insurance / ECGC cover (if applicable)",
        "Forward contract details (if any)",
      ],
    },
    benefits: [
      "Covers the time before the overseas buyer pays",
      "Pre-shipment and post-shipment are different draws",
      "The bank chooses rupee or foreign currency",
      "Bill discounting is a separate receivables product",
      "RupeeDial does not price the facility",
    ],
    faqs: [
      {
        q: "What is pre-shipment credit?",
        a: "Credit the bank may give before the goods are shipped, usually against an export order or a letter of credit. The bank decides the amount.",
      },
      {
        q: "What is post-shipment credit?",
        a: "Credit after the goods have shipped, until the export proceeds are received. It is not the same as a local working-capital loan.",
      },
      {
        q: "Does this page quote an interest rate?",
        a: "No. The calculator rate is an illustration. The bank’s export desk quotes the rate.",
      },
      {
        q: "Is ECGC cover required?",
        a: "Some banks ask for export-credit cover. This page does not say it is compulsory.",
      },
    ],
    documentsNote: "These papers are typical for an export enquiry. The bank’s list is the one that applies.",
    whyLine: "✓ The bank decides the facility and the time",
    process: [
      "You tell us the order and whether you need credit before or after shipment.",
      "A specialist asks for the papers the bank wants.",
      "The bank sanctions, asks for more papers, or declines.",
      "RupeeDial does not issue the credit.",
    ],
    disclosure: "RupeeDial is a facilitator. It does not sanction export finance.",
    related: [
      { href: "/import-finance", label: "Import Finance" },
      { href: "/lc-bg", label: "Letter of Credit and Bank Guarantee" },
      { href: "/invoice-financing", label: "Invoice Financing" },
    ],
  },
  {
    slug: "import-finance",
    productName: "Import Finance",
    seo: {
      title: "Import Finance Online – Buyer’s Credit for Businesses | RupeeDial",
      description:
        "Explore import finance for a business, including buyer’s credit and supplier credit. RupeeDial helps you apply. The bank decides the facility.",
    },
    hero: {
      badge: "Import finance",
      title: "Import Finance for Overseas Purchases",
      description:
        "Import finance helps a business pay an overseas supplier. Buyer’s credit is one form of it. A letter of credit is a separate instrument and has its own page.",
      bullets: [
        "Credit for goods or machinery bought from overseas",
        "Buyer’s credit is arranged through a bank, not by this page",
        "Supplier credit follows the supplier’s terms and the bank’s check",
        "RupeeDial does not open the facility",
      ],
      trust: {
        chips: ["The bank sanctions", "No margin is quoted here", "Call time is not fixed"],
        credit: "The bank decides what it checks.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Ask about import finance",
      ctaSubtitle: "A specialist can explain buyer’s credit and supplier credit. The bank still decides.",
    },
    form: {
      title: "Apply for Import Finance",
      subtitle: "Share supplier, commodity and shipment details.",
      submitLabel: "Get Import Finance Assistance",
      successMessage:
        "Thank you. A specialist will call. The time is not fixed.",
      loanAmountPlaceholder: "Import Facility Limit (₹)*",
      extraFields: [
        {
          name: "importValue",
          placeholder: "Annual Import Value (₹)",
        },
        {
          name: "supplierCountry",
          placeholder: "Supplier Country",
        },
        {
          name: "commodity",
          placeholder: "Commodity / Goods Imported",
        },
      ],
    },
    emi: {
      subtitle: "The prefilled rate is an illustration. It is not an import-finance quote.",
      defaultAmount: 3000000,
      defaultRate: 10,
      illustrativeRate: true,
      defaultTenureMonths: 6,
      minRate: 8,
      maxRate: 15,
      minTenure: 1,
      maxTenure: 12,
    },
    rates: {
      note: "This page does not quote an import rate, an LC commission, or a cash margin. The bank sets those.",
      rows: [
        { label: "Who it is for", value: "A business paying an overseas supplier" },
        { label: "Buyer’s credit", value: "A bank-arranged credit for the import. The tenor is the bank’s" },
        { label: "Supplier credit", value: "Time the supplier gives. The bank may still want its own check" },
        { label: "Interest and fees", value: "Set by the bank. Not quoted here" },
        { label: "Letter of credit", value: "A separate instrument. See the LC and bank guarantee page" },
      ],
    },
    whatIs: {
      title: "What is import finance?",
      description:
        "Import finance is credit for an overseas purchase. It is not export finance, and it is not a local cash-credit limit.",
      cards: [
        {
          title: "Supplier Confidence",
          description: "Timely payments strengthen supplier relationships.",
          icon: Globe,
        },
        {
          title: "Not the LC page",
          description: "An import LC is issued by a bank. Issuance is explained on the LC page.",
          icon: Shield,
        },
        {
          title: "Buyer’s credit",
          description: "Used when the bank arranges longer credit for an import, often machinery. The bank sets the tenor.",
          icon: Factory,
        },
      ],
    },
    eligibility: [
      "A business importing goods or machinery. Many banks ask for an IEC. Confirm that with the bank",
      "A supplier invoice or contract the bank accepts",
      "The bank applies FEMA and its own credit check",
      "Any cash margin is the bank’s decision. This page does not set one",
    ],
    documents: {
      left: [
        "IEC, PAN, GST & KYC",
        "Proforma invoice / import contract",
        "Bill of entry & customs documents (post shipment)",
        "Import LC application (bank format)",
      ],
      right: [
        "Financial statements & bank statements",
        "Insurance & shipping documents",
        "BOE past history for repeat importers",
        "FX hedge / forward details (if any)",
      ],
    },
    benefits: [
      "Pays an overseas supplier without using only your own cash",
      "Buyer’s credit and supplier credit are different arrangements",
      "The bank sets the currency and the tenor",
      "A letter of credit, if you need one, is a separate request",
      "RupeeDial does not quote a margin",
    ],
    faqs: [
      {
        q: "What is buyer’s credit?",
        a: "Credit a bank arranges so an importer can pay a foreign supplier. It is often used for capital goods. The tenor and the rate are the bank’s.",
      },
      {
        q: "Does this page set an LC margin?",
        a: "No. If the bank wants a cash margin on a letter of credit, that percentage is in the bank’s offer.",
      },
      {
        q: "Is this the same as a working-capital loan?",
        a: "No. A working-capital loan is for local cash flow. Import finance is for an overseas purchase.",
      },
      {
        q: "What is supplier credit?",
        a: "Time the overseas supplier gives you to pay. The bank may still ask to confirm or finance that bill.",
      },
    ],
    documentsNote: "These papers are typical for an import enquiry. The bank’s list is the one that applies.",
    whyLine: "✓ The bank decides the facility and the time",
    process: [
      "You share the supplier, the goods and the payment terms.",
      "A specialist asks for the papers the bank wants.",
      "The bank sanctions buyer’s credit, supplier credit, or another facility, or it declines.",
      "RupeeDial does not open the credit.",
    ],
    disclosure: "RupeeDial is a facilitator. It does not sanction import finance.",
    related: [
      { href: "/export-finance", label: "Export Finance" },
      { href: "/lc-bg", label: "Letter of Credit and Bank Guarantee" },
      { href: "/invoice-financing", label: "Invoice Financing" },
    ],
  },
  {
    slug: "lc-bg",
    productName: "LC / BG",
    seo: {
      title: "Letter of Credit and Bank Guarantee Online | RupeeDial",
      description:
        "Explore a letter of credit or a bank guarantee for trade or a contract. RupeeDial helps you apply. The bank decides whether to issue the LC or the BG.",
    },
    hero: {
      badge: "LC and bank guarantee",
      title: "Letter of Credit and Bank Guarantee",
      description:
        "A letter of credit is a bank’s payment undertaking for a trade. A bank guarantee is a bank’s promise if the applicant fails a contract term. The bank issues both. RupeeDial does not.",
      bullets: [
        "An LC facility is for a trade payment, inland or overseas",
        "A bank guarantee can back a tender, performance, or an advance",
        "Commission, margin and the time to issue are the bank’s",
        "RupeeDial does not issue the instrument",
      ],
      trust: {
        chips: ["The bank issues it", "No fee is quoted here", "Call time is not fixed"],
        credit: "The bank decides what it checks.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Ask about an LC or a bank guarantee",
      ctaSubtitle: "A specialist can help you describe the contract. The bank still decides whether to issue it.",
    },
    form: {
      title: "Apply for LC / Bank Guarantee",
      subtitle: "Share transaction or tender details for instrument structuring.",
      submitLabel: "Get LC / BG Assistance",
      successMessage:
        "Thank you. A specialist will call. The time is not fixed.",
      loanAmountPlaceholder: "LC / BG Amount (₹)*",
      extraFields: [
        {
          name: "instrumentType",
          placeholder: "Instrument Type",
          type: "select",
          options: [
            "Import LC",
            "Export LC",
            "Inland LC",
            "Performance BG",
            "Financial BG",
            "Advance Payment BG",
          ],
        },
        {
          name: "beneficiaryName",
          placeholder: "Beneficiary / Employer Name",
        },
        {
          name: "validityPeriod",
          placeholder: "Validity / Tenor (e.g. 12 months)",
        },
      ],
    },
    showEmiCalculator: false,
    emi: {
      subtitle: "",
      defaultAmount: 1000000,
      defaultRate: 0,
      defaultTenureMonths: 12,
      minRate: 0,
      maxRate: 1,
      minTenure: 1,
      maxTenure: 36,
    },
    rates: {
      note: "An LC and a bank guarantee are non-fund instruments. This page does not quote commission, a cash margin, or a SWIFT fee.",
      rows: [
        { label: "Letter of credit", value: "A bank undertakes to pay against compliant documents" },
        { label: "Bank guarantee", value: "A bank undertakes to pay if the applicant fails a stated obligation" },
        { label: "Commission", value: "Set by the issuing bank. Not quoted here" },
        { label: "Cash margin", value: "Set by the bank for that applicant and that contract" },
        { label: "Issue time", value: "The bank’s. This page does not promise a number of days" },
      ],
    },
    whatIs: {
      title: "What are LC and BG?",
      description:
        "A Letter of Credit is a payment undertaking for trade; a Bank Guarantee assures performance or financial obligation to a beneficiary.",
      cards: [
        {
          title: "Payment Assurance",
          description: "LC ensures seller payment on compliant documents.",
          icon: FileText,
        },
        {
          title: "Contract Security",
          description: "BG backs bids, performance and advance recovery.",
          icon: Shield,
        },
        {
          title: "Trade Confidence",
          description: "Enables deals with new domestic & global partners.",
          icon: Landmark,
        },
      ],
    },
    eligibility: [
      "Established relationship with bank or strong financials",
      "Clear underlying contract / trade transaction",
      "Acceptable margin or collateral as per bank",
      "Compliance with KYC, AML and trade regulations",
      "Limit availability under overall exposure cap",
    ],
    documents: {
      left: [
        "LC / BG application form",
        "Underlying contract / PO / tender copy",
        "PAN, GST, IEC (for trade LC)",
        "Board resolution / authorization",
      ],
      right: [
        "Financial statements & bank statements",
        "Margin FD / collateral documents",
        "Previous LC / BG track record",
        "Beneficiary bank details (SWIFT)",
      ],
    },
    benefits: [
      "An LC supports a trade payment. A BG supports a contract obligation",
      "The issuing bank, not RupeeDial, signs the instrument",
      "Inland and overseas LCs are both bank facilities",
      "A tender may ask for a guarantee. The tender, not this page, sets that rule",
      "RupeeDial does not negotiate a margin",
    ],
    faqs: [
      {
        q: "What is the difference between an LC and a BG?",
        a: "A letter of credit is mainly a trade payment against documents. A bank guarantee is a promise to pay if the applicant fails a performance or financial term.",
      },
      {
        q: "How much margin does the bank block?",
        a: "This page does not give a percentage. The issuing bank sets the cash margin for that applicant.",
      },
      {
        q: "Who issues the LC or the guarantee?",
        a: "The bank. RupeeDial only helps you send the enquiry.",
      },
      {
        q: "How soon can a bank issue an LC?",
        a: "This page does not promise a day. The bank issues it after its own checks and an approved limit.",
      },
    ],
    documentsNote: "These papers are typical. The issuing bank’s list is the one that applies.",
    whyLine: "✓ The bank decides whether to issue the instrument",
    process: [
      "You share the contract and whether you need an LC or a bank guarantee.",
      "A specialist collects the papers the bank asks for.",
      "The bank issues the instrument, asks for a margin, or declines.",
      "RupeeDial does not issue it.",
    ],
    disclosure: "RupeeDial is a facilitator. It does not issue a letter of credit or a bank guarantee.",
    related: [
      { href: "/export-finance", label: "Export Finance" },
      { href: "/import-finance", label: "Import Finance" },
      { href: "/invoice-financing", label: "Invoice Financing" },
    ],
  },
  {
    slug: "invoice-financing",
    productName: "Invoice Financing",
    seo: {
      title: "Invoice Financing Online – Discounting and Receivables | RupeeDial",
      description:
        "Explore invoice financing, invoice discounting, bill discounting and receivables finance. RupeeDial helps you apply. The financier decides the advance.",
    },
    hero: {
      badge: "Invoice financing",
      title: "Invoice Financing against Receivables",
      description:
        "Invoice financing, also called invoice discounting or bill discounting, raises money against a business invoice before the buyer pays. It is not a cash-credit limit and it is not a term business loan.",
      bullets: [
        "Finance against a raised invoice, not against stock",
        "The financier decides what share of the invoice it will advance",
        "Recourse and non-recourse are the financier’s terms",
        "RupeeDial does not buy the invoice",
      ],
      trust: {
        chips: ["The financier decides the advance", "No percentage is quoted here", "Call time is not fixed"],
        credit: "The financier decides what it checks.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Ask about invoice financing",
      ctaSubtitle: "A specialist can look at the buyer and the invoice. The financier still decides the advance.",
    },
    form: {
      title: "Apply for Invoice Financing",
      subtitle: "Share buyer and outstanding receivable details.",
      submitLabel: "Get Invoice Finance Offers",
      successMessage:
        "Thank you. A specialist will call. The time is not fixed.",
      loanAmountPlaceholder: "Receivables to Finance (₹)*",
      extraFields: [
        {
          name: "anchorBuyer",
          placeholder: "Main Buyer / Anchor Name",
        },
        {
          name: "averageDebtorDays",
          placeholder: "Average Debtor Days (e.g. 60)",
        },
        {
          name: "invoiceType",
          placeholder: "Invoice Type",
          type: "select",
          options: ["B2B Corporate", "Government / PSU", "Export Invoice"],
        },
      ],
    },
    emi: {
      subtitle: "The prefilled rate is an illustration. It is not an invoice-discount quote.",
      defaultAmount: 2000000,
      defaultRate: 11,
      illustrativeRate: true,
      defaultTenureMonths: 3,
      minRate: 8,
      maxRate: 18,
      minTenure: 1,
      maxTenure: 6,
    },
    rates: {
      note: "This page does not quote a discount rate, a processing fee, or a percentage of the invoice.",
      rows: [
        { label: "Invoice discounting", value: "An advance against an invoice. The buyer may not be told" },
        { label: "Bill discounting", value: "The same idea against a bill of exchange or a trade bill" },
        { label: "Factoring", value: "May include collecting the invoice. That is the financier’s product" },
        { label: "Advance", value: "A share of the invoice. The financier sets the share" },
        { label: "Interest and fees", value: "Set by the financier. Not quoted here" },
      ],
    },
    whatIs: {
      title: "What is invoice financing?",
      description:
        "The business asks a financier for money against invoices that are not yet paid. A cash credit limit, by contrast, is tied to stock and book debts as a revolving account.",
      cards: [
        {
          title: "Against the invoice",
          description: "The advance is a share of the invoice. This page does not state that share.",
          icon: Wallet,
        },
        {
          title: "Buyer Linked Limits",
          description: "Limits based on anchor buyer creditworthiness.",
          icon: Building2,
        },
        {
          title: "Scalable Facility",
          description: "Grow limit as invoicing volumes increase.",
          icon: TrendingUp,
        },
      ],
    },
    eligibility: [
      "A business with invoices a financier will accept. Many look at the buyer’s strength",
      "Invoices that are not already pledged",
      "The financier sets any minimum trading history. This page does not",
      "GST invoices where the financier asks for them",
    ],
    documents: {
      left: [
        "KYC & GST registration",
        "Sample invoices & PO copies",
        "Buyer master list with payment track record",
        "Ledger of outstanding receivables",
      ],
      right: [
        "12 months bank statements",
        "Financial statements",
        "Existing factoring / limit sanctions",
        "Buyer confirmation or no-objection (if required)",
      ],
    },
    benefits: [
      "Raises money against a receivable instead of waiting for the buyer",
      "Discounting and factoring are not the same product",
      "The financier chooses recourse or non-recourse",
      "It is not a cash-credit account",
      "RupeeDial does not fund the invoice",
    ],
    faqs: [
      {
        q: "Is invoice financing the same as factoring?",
        a: "Factoring can include collecting the invoice from the buyer. Invoice discounting is often only the advance, and the seller may keep the collection. The financier’s agreement decides.",
      },
      {
        q: "What is bill discounting?",
        a: "An advance against a bill, such as a bill of exchange, rather than only a tax invoice. The financier decides which bills it will take.",
      },
      {
        q: "What percentage of the invoice is funded?",
        a: "This page does not give a percentage. The financier sets the advance for that buyer.",
      },
      {
        q: "Is this a working-capital loan?",
        a: "No. A working-capital loan is a loan for cash flow. Invoice financing is tied to specific receivables.",
      },
    ],
    documentsNote: "These papers are typical. The financier’s list is the one that applies.",
    whyLine: "✓ The financier decides the advance and the time",
    process: [
      "You share the buyer and the invoices you want financed.",
      "A specialist collects the ledger and the sample bills.",
      "The financier approves a limit, funds an invoice, or declines.",
      "RupeeDial does not pay the invoice.",
    ],
    disclosure: "RupeeDial is a facilitator. It does not discount invoices and it does not sanction the facility.",
    related: [
      { href: "/export-finance", label: "Export Finance" },
      { href: "/cash-credit", label: "Cash Credit Limit" },
      { href: "/business-loan", label: "Business Loan" },
    ],
  },
  {
    slug: "cash-credit",
    productName: "Cash Credit (CC)",
    seo: {
      title: "Cash Credit Limit Online – CC Account for Business | RupeeDial",
      description:
        "Explore a cash credit limit and a CC account for stock and book debts. RupeeDial helps you apply. The bank decides the drawing power.",
    },
    hero: {
      badge: "Cash credit limit",
      title: "Cash Credit Limit for Stock and Book Debts",
      description:
        "A cash credit limit is a revolving CC account. You draw against stock and book debts, and the bank charges interest on what you use. It is not a business overdraft against property, and it is not a one-time working-capital loan.",
      bullets: [
        "A CC account, reviewed by the bank, usually each year",
        "Drawing power follows the stock and book-debt statement",
        "The margin on stock and debtors is the bank’s",
        "RupeeDial does not sanction the limit",
      ],
      trust: {
        chips: ["The bank sets the limit", "No drawing-power percentage here", "Call time is not fixed"],
        credit: "The bank decides what it checks.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Ask about a cash credit limit",
      ctaSubtitle: "A specialist can explain a CC account. The bank still sets the drawing power.",
    },
    form: {
      title: "Apply for Cash Credit Limit",
      subtitle: "Share stock, debtors and turnover for limit assessment.",
      submitLabel: "Get CC Limit Assistance",
      successMessage:
        "Thank you. A specialist will call. The time is not fixed.",
      loanAmountPlaceholder: "CC Limit Required (₹)*",
      extraFields: [
        {
          name: "stockValue",
          placeholder: "Average Stock Value (₹)",
        },
        {
          name: "debtorsValue",
          placeholder: "Average Debtors (₹)",
        },
        {
          name: "businessType",
          placeholder: "Business Type",
          type: "select",
          options: ["Trading", "Manufacturing", "Distribution", "Services"],
        },
      ],
    },
    emi: {
      subtitle: "The prefilled rate is an illustration. A CC account is charged on the amount you use, and the bank sets that rate.",
      defaultAmount: 3000000,
      defaultRate: 10.5,
      illustrativeRate: true,
      defaultTenureMonths: 12,
      minRate: 9,
      maxRate: 16,
      minTenure: 1,
      maxTenure: 12,
    },
    rates: {
      note: "This page does not quote a CC rate, a spread over EBLR or MCLR, a drawing-power percentage, or a processing fee.",
      rows: [
        { label: "Account", value: "A revolving CC account, not a term loan" },
        { label: "Drawing power", value: "The bank’s margin on stock and book debts" },
        { label: "Interest", value: "Charged on the balance you use. The rate is the bank’s" },
        { label: "Stock statement", value: "The bank says how often it wants one" },
        { label: "Overdraft", value: "A different facility. See the business overdraft page" },
      ],
    },
    whatIs: {
      title: "What is Cash Credit?",
      description:
        "Cash credit is a short-term revolving facility where the borrower withdraws funds up to the sanctioned drawing power against current assets.",
      cards: [
        {
          title: "Interest on what you use",
          description: "Banks usually charge a CC on the drawn balance. Confirm that in the sanction.",
          icon: Wallet,
        },
        {
          title: "Inventory Linked",
          description: "Limit moves with stock and receivable levels.",
          icon: Package,
        },
        {
          title: "Continuous Operations",
          description: "Ideal for businesses with rolling working capital needs.",
          icon: TrendingUp,
        },
      ],
    },
    eligibility: [
      "A trading or manufacturing business the bank will consider for a CC account",
      "Stock and book debts the bank can assess",
      "The bank sets any minimum vintage. This page does not",
      "Security over current assets if the bank asks for it",
    ],
    documents: {
      left: [
        "KYC, PAN, GST & incorporation docs",
        "Stock & book debt statement (monthly)",
        "Insurance on hypothecated stock",
        "Property docs if collateral additionally offered",
      ],
      right: [
        "12 months bank statements",
        "ITR & financials (2–3 years)",
        "Creditors list & purchase records",
        "Existing CC / limit sanction (if takeover)",
      ],
    },
    benefits: [
      "A revolving limit for stock and book debts",
      "You draw inside the bank’s drawing power",
      "It is not a business overdraft against a fixed deposit or a property",
      "It is not invoice discounting of one bill",
      "RupeeDial does not set the margin",
    ],
    faqs: [
      {
        q: "How is drawing power worked out?",
        a: "The bank applies its own margin to stock and book debts. This page does not state that margin. A 25% margin would leave 75% as drawing power, but that is only an example of the arithmetic, not a bank rule.",
      },
      {
        q: "How is cash credit different from a business overdraft?",
        a: "Cash credit is assessed on stock and book debts. A business overdraft is a limit on an account, often against collateral such as property or a deposit. The bank’s product name decides.",
      },
      {
        q: "How is this different from a working-capital loan?",
        a: "A working-capital loan is a loan amount for cash flow. A CC account is a limit you draw and repay inside the drawing power.",
      },
      {
        q: "Does a failed stock check cut the limit?",
        a: "The bank can reduce drawing power. This page does not set that rule.",
      },
    ],
    documentsNote: "These papers are typical for a CC enquiry. The bank’s list is the one that applies.",
    whyLine: "✓ The bank decides the limit and the time",
    process: [
      "You share stock, debtors and the limit you want to discuss.",
      "A specialist collects the statements the bank asks for.",
      "The bank sanctions a CC account, asks for more papers, or declines.",
      "RupeeDial does not open the account.",
    ],
    disclosure: "RupeeDial is a facilitator. It does not sanction a cash credit limit.",
    related: [
      { href: "/overdraft", label: "Business Overdraft" },
      { href: "/invoice-financing", label: "Invoice Financing" },
      { href: "/working-capital-loan", label: "Working Capital Loan" },
    ],
  },
  {
    slug: "overdraft",
    productName: "Overdraft (OD)",
    seo: {
      title: "Business Overdraft Online – OD Facility | RupeeDial",
      description:
        "Explore a business overdraft and an OD facility you draw when you need it. RupeeDial helps you apply. The lender decides the limit and the interest.",
    },
    hero: {
      badge: "Business overdraft",
      title: "Business Overdraft for Day-to-Day Cash",
      description:
        "A business overdraft is an OD facility on an account. You draw up to a limit, and interest is charged on the balance you use. It is not a cash-credit limit assessed on stock.",
      bullets: [
        "An OD facility for a business, not a personal overdraft",
        "The limit may be against collateral, or clean if the lender agrees",
        "Interest is on the used balance. This page does not quote a rate",
        "RupeeDial does not sanction the limit",
      ],
      trust: {
        chips: ["The lender sets the limit", "No OD rate is quoted here", "Call time is not fixed"],
        credit: "The lender decides what it checks.",
        call: "A specialist calls after you apply. The time is not fixed.",
      },
      ctaTitle: "Ask about a business overdraft",
      ctaSubtitle: "A specialist can explain an OD facility. The lender still decides the limit.",
    },
    form: {
      title: "Apply for Overdraft Facility",
      subtitle: "Tell us collateral type and limit required.",
      submitLabel: "Get OD Facility Assistance",
      successMessage:
        "Thank you. A specialist will call. The time is not fixed.",
      loanAmountPlaceholder: "OD Limit Required (₹)*",
      extraFields: [
        {
          name: "collateralType",
          placeholder: "Collateral Type",
          type: "select",
          options: [
            "Property",
            "Fixed Deposit",
            "Securities / MF",
            "Clean OD (no collateral)",
            "Other",
          ],
        },
        {
          name: "propertyValue",
          placeholder: "Collateral / Property Value (₹)",
        },
        {
          name: "existingBank",
          placeholder: "Existing Bank (if any)",
        },
      ],
    },
    emi: {
      subtitle: "The prefilled rate is an illustration. It is not an overdraft quote, and the calculator does not add a sample rupee cost.",
      defaultAmount: 2000000,
      defaultRate: 11,
      illustrativeRate: true,
      defaultTenureMonths: 12,
      minRate: 9,
      maxRate: 18,
      minTenure: 1,
      maxTenure: 12,
    },
    rates: {
      note: "This page does not quote an OD rate, a spread over a deposit rate, or a processing fee. Interest is charged on the balance you use. The lender sets that rate.",
      rows: [
        { label: "Facility", value: "A business overdraft limit on an account" },
        { label: "Interest", value: "On the used balance. The rate is the lender’s" },
        { label: "Against a deposit or property", value: "Only if that lender’s product allows it" },
        { label: "Clean OD", value: "Only if the lender offers one. It is not promised here" },
        { label: "Cash credit", value: "A stock-and-debtor limit. See the cash credit page" },
      ],
    },
    whatIs: {
      title: "What is an Overdraft?",
      description:
        "Overdraft allows account holders to withdraw more than their balance up to a sanctioned limit, with flexible repayment.",
      cards: [
        {
          title: "Draw inside the limit",
          description: "After sanction, you draw inside the limit. Sanction itself is not instant.",
          icon: Wallet,
        },
        {
          title: "Collateral is the lender’s rule",
          description: "Some OD facilities are against property or a deposit. This page does not say that makes the rate lower.",
          icon: Landmark,
        },
        {
          title: "Interest Savings",
          description: "Repay when cash flows in — reduces interest burden.",
          icon: IndianRupee,
        },
      ],
    },
    eligibility: [
      "A business the lender will consider for an OD facility",
      "Collateral only if that product asks for it",
      "The lender sets any credit-score or turnover rule. This page does not",
      "A property OD, if offered, still needs the lender’s own checks",
    ],
    documents: {
      left: [
        "KYC of applicant & business",
        "Collateral documents (FD receipt, property papers)",
        "Valuation report for property OD",
        "Income / ITR proof",
      ],
      right: [
        "12 months bank statements",
        "Existing loan statements",
        "Business registration & GST",
        "Insurance of mortgaged property",
      ],
    },
    benefits: [
      "A limit you draw and put back, after the lender sanctions it",
      "Interest is on the used balance, at the lender’s rate",
      "It is not a cash credit limit on stock",
      "A clean overdraft exists only if the lender offers it",
      "RupeeDial does not set the rate",
    ],
    faqs: [
      {
        q: "How is a business overdraft different from cash credit?",
        a: "An OD facility is a limit on an account. Cash credit is assessed on stock and book debts. Use the cash credit page for a CC account.",
      },
      {
        q: "How is overdraft interest worked out?",
        a: "Lenders usually charge interest on the daily balance you have used. This page does not show a sample rupee cost, because that needs the lender’s rate.",
      },
      {
        q: "Can the limit be increased?",
        a: "Only if the lender agrees. This page does not promise a top-up.",
      },
      {
        q: "Is there a charge if you hardly use the limit?",
        a: "Some lenders charge a commitment fee. This page does not quote one.",
      },
    ],
    documentsNote: "These papers are typical for an OD enquiry. The lender’s list is the one that applies.",
    whyLine: "✓ The lender decides the limit and the time",
    process: [
      "You share the limit and whether any collateral is available.",
      "A specialist collects the papers the lender asks for.",
      "The lender sanctions the OD facility, asks for more papers, or declines.",
      "RupeeDial does not open the limit.",
    ],
    disclosure: "RupeeDial is a facilitator. It does not sanction a business overdraft.",
    related: [
      { href: "/cash-credit", label: "Cash Credit Limit" },
      { href: "/working-capital-loan", label: "Working Capital Loan" },
      { href: "/business-loan", label: "Business Loan" },
    ],
  },
];

export const loanProductRoutes = additionalLoanProducts.map((config) => ({
  path: `/${config.slug}`,
  config,
}));
