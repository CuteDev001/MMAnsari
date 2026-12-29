"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { serviceOptions, type EnquiryErrors } from "@/lib/enquiry";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "failed"; message: string };

export function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<EnquiryErrors>({});

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setStatus({ kind: "sending" });
    setErrors({});
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(fields), consent: fields.has("consent") }),
      });
      const result = await response.json();
      if (response.ok) {
        form.current?.reset();
        setStatus({ kind: "sent" });
      } else if (result.errors) {
        setErrors(result.errors);
        setStatus({ kind: "failed", message: "Check the marked fields." });
        const first = Object.keys(result.errors)[0];
        form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      } else {
        setStatus({ kind: "failed", message: result.message });
      }
    } catch {
      setStatus({ kind: "failed", message: "The enquiry was not sent. Check your connection and try again." });
    }
  }

  const invalid = (name: keyof EnquiryErrors) =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};
  const error = (name: keyof EnquiryErrors) =>
    errors[name] && <span className="error" id={`${name}-error`}>{errors[name]}</span>;

  return (
    <form id="enquiry" className="form" ref={form} onSubmit={submit} noValidate>
      <h3>Send an enquiry</h3>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required maxLength={100} {...invalid("name")} />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} {...invalid("email")} />
        {error("email")}
      </div>
      <div className="field">
        <label htmlFor="phone">Phone (optional)</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} {...invalid("phone")} />
        {error("phone")}
      </div>
      <div className="field">
        <label htmlFor="service">Service</label>
        <select id="service" name="service" required defaultValue="" {...invalid("service")}>
          <option value="" disabled>Choose one</option>
          {serviceOptions.map((option) => <option key={option}>{option}</option>)}
        </select>
        {error("service")}
      </div>
      <div className="field field-wide">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required maxLength={3000} {...invalid("message")} />
        <small>Please leave out PAN, Aadhaar, bank details and passwords.</small>
        {error("message")}
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor="fax_number">Leave this empty</label>
        <input id="fax_number" name="fax_number" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="field field-wide">
        <div className="consent">
          <input id="consent" name="consent" type="checkbox" required {...invalid("consent")} />
          <label htmlFor="consent">I agree to the firm using these details to reply to my enquiry, as described in the <Link href="/privacy">privacy notice</Link>.</label>
        </div>
        {error("consent")}
      </div>
      <button className="button" type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending" : "Send enquiry"}
      </button>
      <p className="form-status" role="status">
        {status.kind === "sent" && "Enquiry sent. The firm will reply by email or phone."}
        {status.kind === "failed" && status.message}
      </p>
    </form>
  );
}
