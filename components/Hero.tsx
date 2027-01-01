import Link from "next/link";
import { office } from "@/content/firm";
import { show } from "@/lib/firm";

/** Ledger sheets: vertical sides, slanted lower edge, faint ruled lines. */
const SLOPE = 0.3;
const sheets = [
  { x: -70, w: 250, h: 190 },
  { x: 120, w: 270, h: 95 },
  { x: 390, w: 300, h: 215 },
  { x: 610, w: 260, h: 80 },
  { x: 870, w: 290, h: 175 },
  { x: 1090, w: 210, h: 60 },
  { x: 1250, w: 270, h: 220 },
];

function LedgerSheets() {
  return (
    <svg className="sheets" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="sheet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.62" />
        </linearGradient>
      </defs>
      {sheets.map(({ x, w, h }, i) => {
        const drop = w * SLOPE;
        const rules = Array.from({ length: Math.floor((h + drop) / 26) }, (_, n) => h - 26 * (n + 1));
        return (
          <g key={x} className="sheet" style={{ animationDelay: `${i * 45}ms` }}>
            <clipPath id={`clip-${i}`}>
              <path d={`M${x} 0H${x + w}V${h + drop}L${x} ${h}Z`} />
            </clipPath>
            <path d={`M${x} 0H${x + w}V${h + drop}L${x} ${h}Z`} fill="url(#sheet)" />
            <g clipPath={`url(#clip-${i})`} stroke="#fff" strokeOpacity="0.55">
              {rules.map((y) => (
                <line key={y} x1={x} y1={y} x2={x + w} y2={y + drop} />
              ))}
              <line x1={x + w * 0.7} y1="0" x2={x + w * 0.7} y2={h + drop} />
              <line x1={x + w * 0.7 + 4} y1="0" x2={x + w * 0.7 + 4} y2={h + drop} />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export function Hero() {
  const facts = [
    { label: "Established", value: show("established") },
    { label: "Firm registration no.", value: show("frn") },
    { label: "Office", value: show("city") },
    { label: "Working hours", value: show("hours") },
  ];

  return (
    <section className="hero">
      <LedgerSheets />
      <div className="wrap hero-body">
        <h1>
          {show("name")}{" "}
          <span>Chartered Accountants</span>
        </h1>
        <div className="hero-foot">
          <p>Accounting, GST, income tax and company law compliance in {show("city")}, {office.state}.</p>
          <div className="actions">
            <Link className="button" href="/#services">Our services</Link>
            <Link className="button button-quiet" href="/#contact">Contact us</Link>
          </div>
        </div>
        <dl className="facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
