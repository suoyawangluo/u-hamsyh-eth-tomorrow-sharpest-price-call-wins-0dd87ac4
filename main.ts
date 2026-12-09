import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "ETH falls tomorrow toward $1,380 after buyers failed to reclaim its $1,464.40 24-hour high amid a 13.9% seven-day slide. This call is wrong if ETH trades at $1,464.40.";

if (entry.length < 1 || entry.length > 240 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-240 non-blank characters, got ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
