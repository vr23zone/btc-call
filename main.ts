import { mkdirSync, writeFileSync } from "node:fs";

// Final entry: BTC/USD $54,222 at 21:00 WIB, 5 Dec 2026.
// 38.2% retracement of the $59,558 -> $50,923 flush ($8,635 drop):
// $50,923 + 0.382 x $8,635 = $54,222. See CANDIDATES.md for the full reasoning.
const ENTRY =
  "BTC/USD $54,222 at 21:00 WIB, 5 Dec 2026. After the -11% quantum-warning flush to $50,855 ($2.64B liquidated), the $59,558\u2192$50,923 drop retraces 38.2% to $54,222 as forced selling exhausts and dip buyers return. Wrong on a daily close below $49,500 \u2014 then $44,000 opens.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${[...ENTRY].length} chars)`);
