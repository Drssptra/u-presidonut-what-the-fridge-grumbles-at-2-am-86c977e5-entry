// What the Fridge Grumbles at 2 AM — one-liner entry.
//
// The refrigerator speaks for itself: a 2 AM door-swing, a hopeful stare,
// and an inventory that has not improved since dinner. The program writes
// the single line (plus a trailing newline) to entry.txt inside
// $MAKEFUN_OUTPUT_DIR (falling back to /output) and echoes it to stdout.

import * as fs from "node:fs";
import * as path from "node:path";

const LINE: string =
  "You keep opening me at 2 AM hoping new food spawned; spoiler: it's still expired milk, one lonely pickle, and your poor decisions, chilled.";

function validate(line: string): void {
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 139) {
    throw new Error(`the fridge grumble must be 1-139 characters (the single judged line, trailing newline excluded), got ${charCount}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("the fridge grumbles in one line only: no newline characters allowed");
  }
}

function main(): void {
  validate(LINE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "entry.txt"), LINE + "\n", "utf8");

  console.log(LINE);
}

main();
