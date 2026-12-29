import nodemailer from "nodemailer";
import { parseEnquiry } from "@/lib/enquiry";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_BODY = 20_000;
const recent = new Map<string, number[]>();

function isLimited(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) {
    const kept = times.filter((t) => now - t < WINDOW_MS);
    if (kept.length) recent.set(key, kept);
    else recent.delete(key);
  }
  const times = recent.get(ip) ?? [];
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) return Response.json({ message: "The enquiry is too long." }, { status: 413 });

  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    input = null;
  }
  if (!input || typeof input !== "object") return Response.json({ message: "The enquiry could not be read." }, { status: 400 });

  // Hidden field that people never see. Bots fill it in and get a normal-looking reply.
  if ((input as Record<string, unknown>).fax_number) return Response.json({ ok: true });

  const { data, errors } = parseEnquiry(input as Record<string, unknown>);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isLimited(ip)) {
    return Response.json({ message: "Too many enquiries were sent from this connection. Try again in 10 minutes." }, { status: 429 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !ENQUIRY_TO) {
    console.error("Enquiry not sent: SMTP_HOST, SMTP_USER or ENQUIRY_TO is not set.");
    return Response.json({ message: "The form is not available right now. Please email or call us instead." }, { status: 503 });
  }

  try {
    const port = Number(SMTP_PORT) || 465;
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        auth: SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
        connectionTimeout: 10_000,
      })
      .sendMail({
        from: { name: "Website enquiry", address: SMTP_USER },
        to: ENQUIRY_TO,
        replyTo: { name: data.name, address: data.email },
        subject: `Website enquiry: ${data.service}`,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone || "not given"}`,
          `Service: ${data.service}`,
          "Consent to use these details to reply: yes",
          "",
          data.message,
        ].join("\n"),
      });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Enquiry not sent:", error instanceof Error ? error.message : "unknown error");
    return Response.json({ message: "The enquiry was not sent. Please email or call us instead." }, { status: 502 });
  }
}
