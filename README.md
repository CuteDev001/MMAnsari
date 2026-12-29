# CA firm landing page

Next.js site. All text a non-developer may need to change is in `content/`.

| File | What it holds |
|---|---|
| `content/firm.ts` | Firm name, FRN, address, phone, hours, CA India logo |
| `content/due-dates.ts` | Due dates. Confirm on the official site first, then update `lastChecked` |
| `content/people.ts` | Team |
| `content/services.ts` | Services |

## Commands

- `npm run dev`: work locally
- `npm run build:preview`: build with placeholders. The site stays hidden from search engines
- `npm run build`: launch build. Stops if any firm detail is missing
- `npm start`: run the build

Enquiries are emailed using the settings in `.env.example`. The site needs Node.js hosting.

## ICAI rules to keep (Code of Ethics 2026, Vol. I, chapter 3)

- Firm name in plain text only: no custom logo or monogram, including in the browser tab icon.
- No slogans, testimonials, ratings, fees, banners or pop-ups.
- Audit services stay in a panel that is closed until the visitor opens it.
- Client names only with the client's permission.
- Everything must match the firm's ICAI records.
