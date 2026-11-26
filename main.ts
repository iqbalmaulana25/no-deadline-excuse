// One Line, No Deadline Met
// Writes one single-line joke excusing a missed deadline to /output/entry.txt
// Angle: the deadline gets a head start out of kindness — a selfless twist
// on missing it, with the punch landing on the last two words.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "I didn't miss the deadline, I let it cross the finish line first — it looked nervous going alone.";

// Gate guard: single line of 1-200 characters (counted with the trailing newline).
// The em dash keeps it one sentence while the punch lands at the end.
if (line.includes("\n") || line.trim().length === 0 || line.length + 1 > 200) {
  throw new Error(`entry line breaks the gate: ${line.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
