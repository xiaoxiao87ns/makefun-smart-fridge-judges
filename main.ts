import * as fs from "node:fs";
import * as path from "node:path";

// v2 final: first-person fridge reporting to the group chat, cold-light
// detail up front, and the punchline ("in self-defense") lands last.
const LINE =
  "Family group chat, fridge reporting under my own cold light: fourth 2 AM opening, and the pickle jar just opened itself — in self-defense.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), LINE + "\n", "utf8");
