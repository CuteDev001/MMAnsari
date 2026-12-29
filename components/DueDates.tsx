import { cacheLife } from "next/cache";
import { dueDates, lastChecked, sources, type DueDate } from "@/content/due-dates";
import { todayInIndia, upcomingByMonth } from "@/lib/due-dates";

const areaLabels: Record<DueDate["area"], string> = {
  tax: "Income tax",
  gst: "GST",
  roc: "Company law",
  accounts: "Payroll",
};

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-IN", { ...options, timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));

function Rows({ items }: { items: DueDate[] }) {
  return (
    <ul className="dates">
      {items.map((item) => (
        <li key={item.date + item.title}>
          <time dateTime={item.date}>
            <b>{format(item.date, { day: "numeric" })}</b> {format(item.date, { month: "short" })}
            <small>{format(item.date, { weekday: "long" })}</small>
          </time>
          <div>
            <h4>{item.title}</h4>
            <p>{item.detail}</p>
          </div>
          <span className="tag" data-area={item.area}>{areaLabels[item.area]}</span>
          <a href={sources[item.source].url} target="_blank" rel="noopener noreferrer">
            {sources[item.source].label}<span className="sr-only"> source for {item.title} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export async function DueDates() {
  "use cache";
  cacheLife("hours");
  // DUE_DATES_TODAY is for testing only.
  const months = upcomingByMonth(dueDates, process.env.DUE_DATES_TODAY || todayInIndia());

  return (
    <section className="section wrap" id="due-dates" aria-labelledby="dates-title">
      <div className="section-head">
        <h2 id="dates-title">Upcoming due dates</h2>
        <p>Checked against official sources on {lastChecked}. Authorities can extend a date, so confirm on the official site before you file.</p>
      </div>

      {months.length === 0 && (
        <p className="empty">
          The next list is being prepared. Current dates are on the{" "}
          <a href="https://www.gst.gov.in/">GST portal</a> and the{" "}
          <a href="https://www.incometaxindia.gov.in/tax-calendar">income tax calendar</a>.
        </p>
      )}
      {months.map(({ key, items }, i) => (
        <details key={key} className="month" open={i === 0}>
          <summary>
            <h3>{format(`${key}-01`, { month: "long", year: "numeric" })}</h3>
            <span>{items.length} {items.length === 1 ? "date" : "dates"}</span>
          </summary>
          <Rows items={items} />
        </details>
      ))}

      <p className="roc-note">
        <span className="tag" data-area="roc">Company law</span>
        Annual filings depend on the date of the annual general meeting: AOC-4 within 30 days and MGT-7 within 60 days. See the{" "}
        <a href="https://www.mca.gov.in/" target="_blank" rel="noopener noreferrer">Ministry of Corporate Affairs</a> for any extension in force.
      </p>
    </section>
  );
}
