// Wi-Fi router excuse entry: writes the single judged line to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I didn't lose your call. I dropped it the second your boss froze " +
  "mid-rant — consider it my one act of mercy today.";

const limit = 160;
if (excuse.length === 0 || excuse.length > limit) {
  throw new Error("line length " + excuse.length + " outside 1-" + limit);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse);
console.log("wrote router excuse, " + excuse.length + "/" + limit + " chars");
