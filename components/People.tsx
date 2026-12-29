import Image from "next/image";
import { people } from "@/content/people";

export function People() {
  return (
    <section className="section wrap" id="people" aria-labelledby="people-title">
      <h2 id="people-title">People</h2>
      <div className="people">
        {people.map((person) => (
          <article key={person.email} className="person">
            <Image {...person.photo} alt={`Portrait of ${person.name}`} sizes="(max-width: 600px) 45vw, 260px" />
            <div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
              <dl>
                {person.details.map((detail) => (
                  <div key={detail.label}>
                    <dt>{detail.label}</dt>
                    <dd>{detail.value}</dd>
                  </div>
                ))}
                <div>
                  <dt>Email</dt>
                  <dd><a href={`mailto:${person.email}`}>{person.email}</a></dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
