import { firm, type Firm } from "@/content/firm";

const labels: Record<keyof Firm, string> = {
  name: "Firm name",
  frn: "FRN",
  established: "Year",
  address: "Office address",
  city: "City",
  phone: "Phone number",
  whatsapp: "WhatsApp number",
  email: "Firm email",
  hours: "Working hours",
  lastUpdated: "Date",
};

/** The value, or a visible [placeholder] while the detail is missing. */
export const show = (key: keyof Firm) => firm[key] ?? `[${labels[key]}]`;

export const isComplete = Object.values(firm).every(Boolean);
export const digits = (value: string) => value.replace(/\D/g, "");
