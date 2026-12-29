import Link from "next/link";
import { services } from "@/content/services";

export function ServiceBars() {
  return (
    <section className="section wrap" id="services" aria-labelledby="services-title">
      <h2 id="services-title">Services</h2>
      <div className="bars">
        {services.map((service, i) => (
          <details key={service.id} className="bar" data-area={service.area} name="services" open={i === 0 && !service.reserved}>
            <summary>
              <h3>{service.title}</h3>
              <span className="bar-icon" aria-hidden="true" />
            </summary>
            <div className="bar-body">
              <div>
                <p>{service.summary}</p>
                {!service.reserved && <Link href="/#enquiry">Send an enquiry</Link>}
              </div>
              <ul>
                {service.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
