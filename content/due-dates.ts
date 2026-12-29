import type { Area } from "./services";

export type DueDate = {
  /** YYYY-MM-DD. Past dates disappear from the page automatically. */
  date: string;
  area: Exclude<Area, "neutral">;
  title: string;
  detail: string;
  source: keyof typeof sources;
};

/** When someone last compared the list below with the official sources. */
export const lastChecked = "29 December 2026";

export const sources = {
  gstr1: { label: "GST portal", url: "https://tutorial.gst.gov.in/userguide/returns/GSTR_1.htm" },
  gstr3b: { label: "GST portal", url: "https://tutorial.gst.gov.in/userguide/returns/GSTR3B.htm" },
  tds: { label: "Income Tax Department", url: "https://www.incometaxindia.gov.in/documents/d/guest/form-138-faqs" },
  advanceTax: { label: "Income Tax Department", url: "https://www.incometaxindia.gov.in/documents/d/guest/faq-on-advance-tax" },
  esi: { label: "ESIC", url: "https://www.esic.gov.in/contribution" },
  epf: { label: "EPFO", url: "https://www.epfindia.gov.in/site_docs/PDFs/MiscPDFs/Employer_Information_Booklet.pdf" },
} as const;

/** Add a date only after confirming it on an official site, then update lastChecked. */
export const dueDates: DueDate[] = [
  { date: "2027-01-07", area: "tax", title: "TDS deposit", detail: "Tax deducted in December 2026", source: "tds" },
  { date: "2027-01-11", area: "gst", title: "GSTR-1, monthly", detail: "December 2026", source: "gstr1" },
  { date: "2027-01-13", area: "gst", title: "GSTR-1, quarterly", detail: "October to December 2026", source: "gstr1" },
  { date: "2027-01-15", area: "accounts", title: "EPF contribution", detail: "December 2026 wages", source: "epf" },
  { date: "2027-01-15", area: "accounts", title: "ESI contribution", detail: "December 2026 wages", source: "esi" },
  { date: "2027-01-20", area: "gst", title: "GSTR-3B, monthly", detail: "December 2026", source: "gstr3b" },
  { date: "2027-01-22", area: "gst", title: "GSTR-3B, quarterly", detail: "October to December 2026, 22 or 24 January depending on State", source: "gstr3b" },
  { date: "2027-01-31", area: "tax", title: "TDS statements", detail: "October to December 2026, Forms 138, 140 and 144", source: "tds" },
  { date: "2027-02-07", area: "tax", title: "TDS deposit", detail: "Tax deducted in January 2027", source: "tds" },
  { date: "2027-02-11", area: "gst", title: "GSTR-1, monthly", detail: "January 2027", source: "gstr1" },
  { date: "2027-02-15", area: "accounts", title: "EPF contribution", detail: "January 2027 wages", source: "epf" },
  { date: "2027-02-15", area: "accounts", title: "ESI contribution", detail: "January 2027 wages", source: "esi" },
  { date: "2027-02-20", area: "gst", title: "GSTR-3B, monthly", detail: "January 2027", source: "gstr3b" },
  { date: "2027-03-07", area: "tax", title: "TDS deposit", detail: "Tax deducted in February 2027", source: "tds" },
  { date: "2027-03-11", area: "gst", title: "GSTR-1, monthly", detail: "February 2027", source: "gstr1" },
  { date: "2027-03-15", area: "tax", title: "Advance tax, final instalment", detail: "100% of advance tax for tax year 2026-27", source: "advanceTax" },
  { date: "2027-03-15", area: "accounts", title: "EPF contribution", detail: "February 2027 wages", source: "epf" },
  { date: "2027-03-15", area: "accounts", title: "ESI contribution", detail: "February 2027 wages", source: "esi" },
  { date: "2027-03-20", area: "gst", title: "GSTR-3B, monthly", detail: "February 2027", source: "gstr3b" },
];
