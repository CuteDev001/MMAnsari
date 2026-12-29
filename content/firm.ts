/**
 * Firm details. Every value must match the ICAI records (Code of Ethics 2026, 3.3.21).
 * Fill in every null: `npm run build` refuses to build until all of them are set.
 */
export type Firm = {
  name: string | null;
  frn: string | null;
  established: string | null;
  address: string | null;
  city: string | null;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  hours: string | null;
  lastUpdated: string | null;
};

export const firm: Firm = {
  /** Exact name registered with ICAI, without the words "Chartered Accountants". */
  name: "M M Ansari & Associates",
  /** Firm Registration Number. */
  frn: "039374C",
  /** Year of establishment, e.g. "2021". */
  established: "2026",
  /** Full professional address registered with ICAI. */
  address: "Bashir Market, Akharghat Road, Zero Mile, opposite Aditya Vision, Muzaffarpur, Bihar 842002",
  city: "Muzaffarpur",
  /** With country code, e.g. "+91 98765 43210". */
  phone: "+91 621 4407885",
  /** With country code. May be the same as phone. */
  whatsapp: "+91 89359 83122",
  /** Official firm email shown on the page. */
  email: "moin@cammassociates.in",
  /** e.g. "Monday to Saturday, 10 am to 6 pm". */
  hours: "Monday to Saturday, 10 am to 6 pm",
  /** Date the content was last reviewed, e.g. "5 January 2027". */
  lastUpdated: "30 December 2026",
};

/**
 * Official CA India logo file from ICAI, placed in /public and unaltered,
 * e.g. { src: "/ca-india-logo.png", width: 400, height: 200 } (its real pixel size).
 * Leave null to show no logo. Do not redraw, recolour or crop it.
 */
export const caIndiaLogo: { src: string; width: number; height: number } | null = null;

/**
 * What the office map searches for. Google has no single result for Bashir Market,
 * so the pin marks the landmark opposite. For a pin on the office itself, use its
 * "latitude,longitude" from Google Maps and set mapNote to "".
 */
export const mapQuery = "Aditya Vision, Akharghat Road, Zero Mile, Muzaffarpur";
export const mapNote = "The pin marks Aditya Vision. The office is opposite, in Bashir Market.";

export const siteUrl = "https://cammassociates.in";
