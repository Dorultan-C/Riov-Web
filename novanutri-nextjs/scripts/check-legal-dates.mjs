import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = await readFile(path.join(root, "content", "legal-dates.ts"), "utf8");
const isoDate = /^\d{4}-\d{2}-\d{2}$/;

function readDate(name) {
  const match = source.match(new RegExp(`export const ${name} = "([^"]*)"`));
  if (!match) {
    throw new Error(`Could not read ${name} from content/legal-dates.ts`);
  }
  return match[1];
}

const dates = {
  LEGAL_LAST_UPDATED: readDate("LEGAL_LAST_UPDATED"),
  LEGAL_EFFECTIVE_DATE: readDate("LEGAL_EFFECTIVE_DATE"),
};

const failures = [];
for (const [name, value] of Object.entries(dates)) {
  if (value.includes("[")) {
    failures.push(`${name} still contains a placeholder: ${value}`);
  } else if (!isoDate.test(value)) {
    failures.push(`${name} must be YYYY-MM-DD, got: ${value}`);
  }
}

if (failures.length > 0) {
  console.error("Legal dates are not ready to publish:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
