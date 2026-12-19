// The funniest excuse for missing a meeting: nine floors in a lift while
// the CEO pitches his sourdough starter. One English sentence, 20 words
// by whitespace count (19 discounting the em dash), inside the 20-word cap;
// 100 characters, inside the 1 to 150 gate.
// The file is written with no trailing newline: entry.txt holds exactly
// this one sentence.
import * as fs from "node:fs";
import * as path from "node:path";

const excuse =
  "Sorry \u2014 I got stuck in the lift with our CEO for nine floors while he pitched his sourdough starter.";

const maxWords = 20;
const ceiling = 150;
const words = excuse.split(/\s+/).filter(Boolean).length;
const n = [...excuse].length;
if (words > maxWords) {
  throw new Error(`excuse is ${words} words; the task allows at most ${maxWords}`);
}
if (n < 1 || n > ceiling) {
  throw new Error(`excuse is ${n} characters; the gate allows 1 to ${ceiling}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), excuse, "utf8");
console.log(excuse);
console.error(`entry.txt: ${n} characters, ${words} words`);
