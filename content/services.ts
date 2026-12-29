export type Area = "tax" | "gst" | "roc" | "accounts" | "neutral";

export type Service = {
  id: string;
  title: string;
  area: Area;
  summary: string;
  items: string[];
  /**
   * Services reserved for Chartered Accountants may only be shown on a specific
   * "pull" request (Code of Ethics 2026, 3.3.3 and 3.3.7(vii)). These start
   * closed, carry no enquiry link and stay out of metadata.
   */
  reserved?: boolean;
};

export const services: Service[] = [
  {
    id: "income-tax",
    title: "Income tax",
    area: "tax",
    summary: "Returns, tax deducted at source and representation before the tax authorities.",
    items: [
      "Income tax returns for individuals, firms and companies",
      "Tax planning",
      "TDS and TCS compliance",
      "Scrutiny and assessment representation",
      "Appeals",
    ],
  },
  {
    id: "gst",
    title: "GST",
    area: "gst",
    summary: "Registration, periodic and annual returns, and replies to notices.",
    items: [
      "GST registration",
      "Monthly and quarterly returns (GSTR-1, GSTR-3B)",
      "Annual return and reconciliation (GSTR-9, GSTR-9C)",
      "Input tax credit reconciliation",
      "Notices and litigation support",
    ],
  },
  {
    id: "company-law",
    title: "Company law and ROC",
    area: "roc",
    summary: "Incorporation, annual filings and statutory records under company law.",
    items: [
      "Company and LLP incorporation",
      "Annual filings (AOC-4, MGT-7)",
      "Board meeting and EGM documentation",
      "Statutory registers",
      "Filings for auditor appointments and changes",
    ],
  },
  {
    id: "accounting",
    title: "Accounting and payroll",
    area: "accounts",
    summary: "Books of account, payroll and periodic reports for management.",
    items: [
      "Tally configuration",
      "Bookkeeping",
      "MIS reporting",
      "Payroll",
      "Preparation of financial statements",
    ],
  },
  {
    id: "advisory",
    title: "Advisory and registrations",
    area: "neutral",
    summary: "Registrations and the financial documents that banks ask for.",
    items: [
      "MSME (Udyam) registration",
      "Project reports for bank loans",
      "CMA data",
      "Trust and NGO registration and compliance",
    ],
  },
  {
    id: "audit",
    title: "Audit and assurance",
    area: "neutral",
    reserved: true,
    summary: "Audits under company law, tax law and other requirements.",
    items: [
      "Statutory audit",
      "Tax audit (section 63 of the Income-tax Act, 2025; earlier section 44AB)",
      "Internal audit",
      "Bank and stock audit",
    ],
  },
];
