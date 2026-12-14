import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "I did ring at 7 — you slapped me into the laundry basket, so I spent your 9 A.M. meeting muffled inside yesterday's gym sock, beeping for rescue.";

if (line.length > 200) {
  throw new Error(`entry line is ${line.length} characters, over the 200 limit`);
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
