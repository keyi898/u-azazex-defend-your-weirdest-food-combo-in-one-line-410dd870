import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Cheese puffs crumbled over tomato soup dissolve into salty orange clouds that thicken it — plus the crunch croutons promise but never deliver.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry length out of range: ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is whitespace only");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

try {
  validate(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  console.log(`wrote entry (${line.length} chars) to ${join(outDir, "entry.txt")}`);
} catch (err) {
  console.error(`error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
