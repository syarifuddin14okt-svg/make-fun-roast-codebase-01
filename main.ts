import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: replaced the vague "which is a mess" filler with a concrete
// sting (all three utils files imported by main.ts) and a sharp comparison
// (three exes sharing a house) so the joke lands on first read.
const line =
  "We have utils.ts, utils2.ts and utils_FINAL_really.ts, all imported by main.ts, so refactoring is three exes sharing a house and arguing over the furniture.";

if (!line.trim()) throw new Error("entry must not be blank");
if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
if (line.length > 180) throw new Error(`entry is ${line.length} chars, over 180`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${line.length} chars): ${line}`);
