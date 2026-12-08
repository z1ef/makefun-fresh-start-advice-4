import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of advice for a fresh start, exactly 119 characters.
// Two-beat structure: beat one is the action — travel light and tell
// the one person who never demanded a reason; beat two is the payoff —
// she has already saved your address as home, so the fresh start is
// real because someone else already treats it as one.
// Gate: the sealed output must be UTF-8 text of 1 to 120 characters,
// with no leading or trailing whitespace (checked below).
// Deterministic: the same bytes on every run, no network, no randomness.
const entry =
  "Pack one bag, leave the rest, and text your address to the friend who never asked why — she's already saved it as home.";

// Self-check: the sealed gate wants UTF-8 text of 1 to 120 characters.
if (entry.length === 0 || entry.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${entry.length}`);
}
if (entry.trim() !== entry) {
  throw new Error("entry must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
