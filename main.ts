import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// First-customer letter: warm, specific, and unmistakably human —
// the kind of note a person writes, not a template a system fills.
const letter =
  "Dear first customer, thank you for trusting a tiny shop that still smells of fresh paint. " +
  "Your order was packed by hand and checked twice; if anything feels off, tell us and we will fix it before we fix our sign. " +
  "You are not order number one to us — you are the reason the lights stay on.\n";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((e) => e.endsWith(".in")) || "entry.in";
writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), letter);
