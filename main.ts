import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line pitching Solana the network to someone who has never used it:
// a named, true-sounding remittance scene (lola, Dubai) carrying Solana's two
// signature numbers — 0.4s settlement and a sub-cent fee. No coin, no price,
// no promised return; the network itself is the subject.
const ENTRY =
  "My lola sent my allowance from Dubai on Solana \u2014 it landed in 0.4 seconds, and the fee was less than a tenth of a cent.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} characters`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
