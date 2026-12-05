import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line: 126 characters, one sentence. Chosen from 20 candidates
// across two improvement rounds; the CrowLLM panel was unusable (saturation),
// so the internal winner stands — see README.md.
const line =
  "By 2027 the accountant's month-end close reconciles itself by 3am, and the only journal entry left is the one writing her off.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
