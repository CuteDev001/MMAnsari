import { firm, mapNote, mapQuery } from "@/content/firm";
import { digits, show } from "@/lib/firm";
import { EnquiryForm } from "./EnquiryForm";
import { OfficeMap } from "./OfficeMap";

export function Contact() {
  return (
    <section className="section wrap" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <div className="contact">
        <div>
          <dl className="contact-list">
            <div><dt>Office</dt><dd>{show("address")}</dd></div>
            <div><dt>Working hours</dt><dd>{show("hours")}</dd></div>
            <div>
              <dt>Phone</dt>
              <dd>{firm.phone ? <a href={`tel:+${digits(firm.phone)}`}>{firm.phone}</a> : show("phone")}</dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>{firm.whatsapp ? <a href={`https://wa.me/${digits(firm.whatsapp)}`}>{firm.whatsapp}</a> : show("whatsapp")}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{firm.email ? <a href={`mailto:${firm.email}`}>{firm.email}</a> : show("email")}</dd>
            </div>
          </dl>
          <OfficeMap query={mapQuery} note={mapNote} />
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
