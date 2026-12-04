// The Easiest Bounty in the World — one word, and nothing else.
//
// The chosen word is "apricity": the warmth of the sun in winter.
// It wins its pairings on every line of the judge's brief at once —
// a beautiful sound (soft, sunlit, easy in one breath), a strange and
// rare word almost nobody reaches for first, and a whole feeling in it:
// cold air, and warmth finding you anyway. No explanation needed.
// The gate allows 1–280 characters, but the bounty is one word and
// nothing else, so the program refuses to write anything that is not
// exactly one word: any whitespace in WORD is a bug, and it fails
// loudly instead of submitting a two-word entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return env.startsWith("/") ? env : resolve(ROOT, env);
}

const WORD = "apricity";

if (/\s/.test(WORD) || WORD.length === 0) {
  throw new Error("entry must be exactly one word");
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote entry.txt: ${WORD}`);
