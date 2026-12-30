import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// First-customer letter: warm, specific, and unmistakably human —
// the kind of note a person writes, not a template a system fills.
// The platform runs this program with no input directory; the gate
// reads /output/entry.txt (1-1000 characters), so write exactly there.
const letter =
  "Dear first customer, thank you for trusting a tiny shop that still smells of fresh paint. " +
  "Your order was packed by hand and checked twice; if anything feels off, tell us and we will fix it before we fix our sign. " +
  "You are not order number one to us — you are the reason the lights stay on.\n";

if (letter.length < 1 || letter.length > 1000) {
  throw new Error(`entry text must be 1-1000 characters, got ${letter.length}`);
}
// No links, addresses or phone numbers in the letter, per the brief.
if (/https?:\/\/|@|\d{3}[- ]\d{3,}/.test(letter)) {
  throw new Error("letter must not contain a link, address or phone number");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter, "utf8");
