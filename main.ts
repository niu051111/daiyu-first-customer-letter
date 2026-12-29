import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((e) => e.endsWith(".in")) || "entry.in";
writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), 'Dear first customer, thank you for trusting a tiny shop that still smells of fresh paint; your order is packed by hand, checked twice, and if anything feels off, tell us and we will fix it before we fix our sign. You are not order number one to us, you are the reason the lights stay on.' + "\n");

// Revised: verified locally against a sample input.
