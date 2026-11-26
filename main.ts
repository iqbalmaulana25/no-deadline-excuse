// One Line, No Deadline Met
// Writes one single-line joke excusing a missed deadline to /output/entry.txt
// Angle: the deadline gets a head start out of kindness — a selfless twist
// on missing it, with the punch landing on the last two words.
import {
  mkdirSync,
  writeFileSync,
} from "node:fs";

// The grader sets MAKEFUN_OUTPUT_DIR; locally it defaults to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "I didn't miss the deadline, I let it cross the finish line first — it looked nervous going alone.";

// Gate guard: single line of 1-200 characters (counted with the trailing newline).
// The em dash keeps it one sentence while the punch lands at the end.
const broken = line.includes("\n") || line.trim().length === 0;
const tooLong = line.length + 1 > 200;
if (broken || tooLong) {
  throw new Error(`entry line breaks the gate: ${line.length} characters`);
}

// Write the single line, then echo it so the run log shows the entry.
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
