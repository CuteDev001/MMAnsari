import { firm, siteUrl } from "@/content/firm";
import { people } from "@/content/people";
import { services } from "@/content/services";
import { isComplete } from "@/lib/firm";

/**
 * Plain-text summary for AI assistants (llmstxt.org). Built from the same content
 * as the page, so the two never disagree. Reserved services stay out, as in lib/seo.ts.
 */
export function GET() {
  if (!isComplete) return new Response("Not found", { status: 404 });
  const proprietor = people[0];
  const text = `# ${firm.name}

> Chartered Accountants in ${firm.city}, India. ICAI firm registration number ${firm.frn}, established ${firm.established}.

## Contact

- Office: ${firm.address}
- Working hours: ${firm.hours}
- Phone: ${firm.phone}
- WhatsApp: ${firm.whatsapp}
- Email: ${firm.email}

## Proprietor

- Name: ${proprietor.name}
- Role: ${proprietor.role}
${proprietor.details.map((d) => `- ${d.label}: ${d.value}`).join("\n")}

## Services

${services
  .filter((service) => !service.reserved)
  .map((service) => `### ${service.title}\n\n${service.summary}\n\n${service.items.map((item) => `- ${item}`).join("\n")}`)
  .join("\n\n")}

## Pages

- [Home](${siteUrl}/): services, upcoming statutory due dates, people and contact details
- [Privacy](${siteUrl}/privacy): how enquiry details are used
- [Disclaimer](${siteUrl}/disclaimer): terms for the general information on the website

The website gives general information, not professional advice. Check due dates on the official government portals.

Last updated: ${firm.lastUpdated}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
