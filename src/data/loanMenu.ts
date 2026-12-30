export type LoanMenuItem = {
  value: string;
  label: string;
  match?: string;
  apiCategory?: string;
};

export const LOAN_MENU: LoanMenuItem[] = [
  { value: "all", label: "All loans" },
  { value: "personal", label: "Personal Loan", match: "personal" },
  { value: "home", label: "Home Loan", match: "home" },
  { value: "lap", label: "Loan Against Property", match: "lap" },
  { value: "business", label: "Business Loan", match: "business" },
  { value: "msme", label: "MSME Loan", match: "msme" },
  { value: "mudra", label: "Mudra Loan", match: "mudra" },
  { value: "car", label: "Car Loan", match: "car" },
  { value: "education", label: "Education Loan", match: "education" },
  { value: "machinery", label: "Machinery Loan", match: "machinery" },
  { value: "working-capital", label: "Working Capital Loan", match: "working" },
  { value: "cash-credit", label: "Cash Credit", match: "cash" },
  { value: "overdraft", label: "Overdraft", match: "overdraft" },
  { value: "startup", label: "Startup Loan", match: "startup" },
  { value: "cgtmse", label: "CGTMSE Loan", match: "cgtmse" },
  { value: "pmegp", label: "PMEGP Loan", match: "pmegp" },
  { value: "standup-india", label: "Stand-Up India", match: "standup" },
  { value: "export-finance", label: "Export Finance", match: "export" },
  { value: "import-finance", label: "Import Finance", match: "import" },
  { value: "invoice-financing", label: "Invoice Financing", match: "invoice" },
  { value: "credit-card", label: "Credit Card", match: "credit", apiCategory: "credit_card" },
  { value: "insurance", label: "Insurance", match: "insurance", apiCategory: "insurance" },
];
