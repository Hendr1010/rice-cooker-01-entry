import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Six years you have eaten straight from my pot with the serving spoon \u2014 I have seen things no appliance should see.";

// Gate from the bounty rules: entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. Fail loudly here instead of shipping
// an invalid artifact to the sealed scorer.
function checkedLine(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`line is ${chars} characters, outside the 1-140 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("line is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("line must be a single line");
  }
  return text;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), checkedLine(LINE), "utf8");
