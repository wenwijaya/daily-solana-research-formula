// The Daily Solana Research Formula — program/v1 entrypoint.
// Writes the formula text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: fixed text, no network, no clock, no randomness.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA: string =
  "DAILY SOLANA RESEARCH FORMULA - 06:55 UTC. " +
  "1) PULL: Birdeye price/volume, Helius webhooks (whales, new mints), " +
  "Jupiter quotes, LunarCrush social, DexScreener trending. " +
  "2) SCORE 0-100: +30 volume >2x 7d median; +25 whale net inflow; " +
  "+20 social spike; +15 new-holder growth; -20 wash-trade flag. " +
  "3) ALERT if score >=70 AND 24h move >5%: Telegram #sol-alerts, " +
  "max 1/token/6h, digest 07:00 UTC. " +
  "4) LOG every signal to Postgres; Friday review retunes weights; " +
  "LLM capped $5/day. " +
  "FAIL-SAFE: stale feed >10 min pages on-call; Helius 429 backs off 60s x3 " +
  "then Birdeye-only; no data, no alert.";

function main(): void {
  try {
    const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
    mkdirSync(outDir, { recursive: true });
    chmodSync(outDir, 0o755);
    const text: string = FORMULA.trim();
    if (text.length < 1 || text.length > 600) {
      process.stderr.write("entry text length out of gate: " + text.length + "\n");
    }
    const outPath: string = join(outDir, "entry.txt");
    writeFileSync(outPath, text + "\n", { encoding: "utf8", mode: 0o644 });
    chmodSync(outPath, 0o644);
  } catch (err) {
    process.stderr.write("render failed: " + String(err) + "\n");
  }
}

main();
