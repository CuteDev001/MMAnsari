import { services } from "@/content/services";

export type Enquiry = { name: string; email: string; phone: string; service: string; message: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry | "consent", string>>;

export const serviceOptions = [...services.map((s) => s.title), "Something else"];

/** Checks a submitted enquiry. Used by the server, which is the final word. */
export function parseEnquiry(input: Record<string, unknown>): { data: Enquiry; errors: EnquiryErrors } {
  const text = (key: string) => (typeof input[key] === "string" ? (input[key] as string).trim() : "");
  const line = (key: string) => text(key).replace(/\s+/g, " ");
  const data = { name: line("name"), email: line("email"), phone: line("phone"), service: line("service"), message: text("message") };
  const errors: EnquiryErrors = {};

  if (!data.name || data.name.length > 100) errors.name = "Enter your name, up to 100 characters.";
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(data.email) || data.email.length > 200) errors.email = "Enter an email address, such as name@example.com.";
  if (data.phone && !/^\+?[\d\s()-]{7,20}$/.test(data.phone)) errors.phone = "Enter a phone number using digits, or leave it empty.";
  if (!serviceOptions.includes(data.service)) errors.service = "Choose a service.";
  if (!data.message || data.message.length > 3000) errors.message = "Enter a message, up to 3,000 characters.";
  if (input.consent !== true) errors.consent = "Tick the box so we can use your details to reply.";
  return { data, errors };
}
