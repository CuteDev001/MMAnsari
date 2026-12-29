// Stops a production build while firm details are missing.
// Usage: node --experimental-strip-types scripts/check-content.mjs [path to firm.ts]
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const file = resolve(process.argv[2] ?? "content/firm.ts");
const { firm, caIndiaLogo } = await import(pathToFileURL(file).href);
const missing = Object.keys(firm).filter((key) => !firm[key]?.trim());

if (!caIndiaLogo) console.warn("Note: the CA India logo is not set, so none is shown.");
if (missing.length) {
  console.error(`Cannot build for launch. Missing in content/firm.ts: ${missing.join(", ")}`);
  console.error("To build a preview with placeholders, run: npm run build:preview");
  process.exit(1);
}
console.log("Firm details are complete.");
