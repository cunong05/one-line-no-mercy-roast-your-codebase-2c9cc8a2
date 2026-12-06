// One Line, No Mercy: Roast Your Codebase — make.fun bounty entry.
// Writes a single-sentence roast of a messy codebase (<=180 chars)
// to /output/entry.txt. Deterministic: same output on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Your codebase has a 900-line function called doStuff, a README that just says TODO, and a tests folder with exactly one empty file in it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST + "\n", "utf8");
console.log(`entry (${ROAST.length} chars): ${ROAST}`);
