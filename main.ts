// Funniest Robot Vacuum Dating Bio — make.fun entry.
// The entry is the one-line bio itself. main.ts writes it to
// /output/entry.txt (or $ENTRY_OUTPUT locally), where the gate scorer
// checks it is 1-160 characters of UTF-8 text and the judge compares it
// two at a time against the other entries.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const BIO =
  "I've mapped your whole apartment and still get lost under the bed. My battery dies in two hours, but my love is rechargeable — swipe right.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = process.env.ENTRY_OUTPUT ?? `${outDir}/entry.txt`;

// Gate: the scorer only accepts 1-160 characters of non-whitespace UTF-8.
if (BIO.length < 1 || BIO.length > 160 || BIO.trim().length === 0) {
  throw new Error(`bio must be 1-160 chars, got ${BIO.length}`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, BIO, "utf8");
console.log(`wrote ${BIO.length} chars to ${outPath}`);
