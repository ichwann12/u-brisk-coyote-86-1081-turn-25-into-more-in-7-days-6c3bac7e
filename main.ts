// Turn $25 Into More in 7 Days: One Line — entry program.
// Writes the one-line money plan to <MAKEFUN_OUTPUT_DIR>/entry.txt.
//
// The plan, in full: buy 25 thrift-store mugs at $1 each (the whole $25),
// wash and photograph them, list them for local pickup on Facebook
// Marketplace at $4 each starting today; if none sells in 2 days, cut the
// price to $2.50. Target: $100 by day 7 (25 x $4). No shipping, no fees.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Buy 25 thrift-store mugs at $1 each ($25), wash, photograph and list them for local pickup on Facebook Marketplace at $4 each today; if none sells in 2 days, cut to $2.50 — target $100 by day 7.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space. Fail loudly here instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-240 non-blank chars, got ${ENTRY.length}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
