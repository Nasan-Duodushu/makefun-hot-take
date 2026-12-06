import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ENTRY =
  "AI coding agents did not make programming faster; they moved the work from writing code to reading diffs, and reading code you did not write was always the slow part.";

async function main(): Promise<void> {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 199) {
    throw new Error(`Entry must be 1-199 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("Entry must be a single line");
  }
  if ((text.match(/\./g) ?? []).length !== 1) {
    throw new Error("Entry must be exactly one sentence");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "entry.txt"), text + "\n", "utf8");
  console.log(`Wrote ${text.length} characters to entry.txt`);
}

await main();
