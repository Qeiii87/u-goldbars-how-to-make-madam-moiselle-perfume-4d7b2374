import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Read the recipe text shipped in this repository.
const entryPath = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryPath, "utf8");

// Write it to the grader's output directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);

// The entry text is now in the output directory, ready for the gate.
console.log(`Wrote ${text.length} characters to ${join(outDir, "entry.txt")}.`);
