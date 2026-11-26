import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: a kind, funny fortune for a houseplant.
const LINE =
  "Your leaves will outgrow the pot, your owner will finally water you on time, and the cat will respect you. Probably.";
const MAX_CHARS = 120;

const problems: string[] = [];
if (!LINE.trim()) problems.push("line is empty or whitespace only");
if (LINE.length > MAX_CHARS)
  problems.push(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
if (LINE.includes("\n")) problems.push("line must be a single line");
if (problems.length > 0) {
  for (const p of problems) console.error(`invalid entry: ${p}`);
  process.exit(1);
}

// Theme guard: the fortune must be about the houseplant itself.
const THEME_WORDS = ["leaves", "pot", "water", "plant"];
if (!THEME_WORDS.some((w) => LINE.toLowerCase().includes(w))) {
  console.error("invalid entry: line is not about the houseplant");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
