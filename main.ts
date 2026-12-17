// One line: the worst advice I ever actually followed, and what it cost.
// The joke is specific on purpose: the advice, the safe code 0000, the
// passport locked inside, and the ferry missed while wearing a towel.
// At 139 characters it fits the 140-character limit with one to spare.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dad said 'never read manuals, just press buttons' — I set the hotel safe to 0000, locked my passport inside, and missed a ferry in a towel.";

function main(): void {
  if (LINE.length > 140) {
    throw new Error(`line is ${LINE.length} characters, over the 140 limit`);
  }
  if (LINE.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
  console.log(LINE);
}

main();
