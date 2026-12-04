import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Mr Snail, this $59 two-person tent pitches in minutes and sleeps you plus a guest, for nights when carrying your own house everywhere starts to feel like showing off.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

if (line.trim().length === 0 || line.length > 199 || line.includes("\n")) {
  throw new Error(`entry must be one non-empty line of at most 199 characters; got ${line.length}`);
}

mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line, "utf8");
console.log(`wrote ${line.length} characters to ${outputPath}`);
