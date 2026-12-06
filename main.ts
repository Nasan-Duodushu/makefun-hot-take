import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "AI coding agents did not make programming faster; they moved the work from writing code to reading diffs, and reading code you did not write was always the slow part.";

const MAX_CHARS = 199;

class HotTake {
  readonly text: string;

  constructor(text: string) {
    this.text = text.trim();
  }

  validate(): void {
    if (this.text.length < 1 || this.text.length > MAX_CHARS) {
      throw new Error(
        `Entry must be 1-${MAX_CHARS} characters, got ${this.text.length}`,
      );
    }
    if (/\n/.test(this.text)) {
      throw new Error("Entry must be a single line");
    }
    const sentences = this.text.split(".").filter((s) => s.trim().length > 0);
    if (sentences.length !== 1) {
      throw new Error("Entry must be exactly one sentence");
    }
    if (!this.text.endsWith(".")) {
      throw new Error("Entry must end with a full stop");
    }
  }

  render(outputDir: string): string {
    this.validate();
    if (!existsSync(outputDir)) {
      mkdirSync(outputDir, { recursive: true });
    }
    const target = join(outputDir, "entry.txt");
    writeFileSync(target, this.text + "\n", "utf8");
    return target;
  }
}

const take = new HotTake(LINE);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const written = take.render(outDir);
console.log(`Wrote ${take.text.length} characters to ${written}`);
