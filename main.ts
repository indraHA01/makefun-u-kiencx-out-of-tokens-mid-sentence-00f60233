// Out of Tokens, Mid-Sentence — make.fun entry
// Writes one funny one-line error message to /output/entry.txt.
// Node 22+ (runs TypeScript as-is). No dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: a flat real error message that then performs the very
// failure it reports — it gets cut off mid-sentence, mid-word.
const ENTRY =
  "Error 402: out of tokens. The rest of this sentence was brilliant, but you'll never\u2014";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate: /output/entry.txt must be UTF-8 text of 1–140 characters,
// not only white space, and a single line.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(ENTRY);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${OUTPUT_PATH}`);
