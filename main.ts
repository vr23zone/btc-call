import { mkdirSync, writeFileSync } from "node:fs";

// ---------------------------------------------------------------------------
// Forecast (final entry text — do not change the wording or the number).
// BTC/USD $54,222 at 21:00 WIB, 5 Dec 2026.
// 38.2% retracement of the $59,558 -> $50,923 flush ($8,635 drop):
// $50,923 + 0.382 x $8,635 = $54,222. See CANDIDATES.md for the full reasoning.
// ---------------------------------------------------------------------------
const ENTRY =
  "BTC/USD $54,222 at 21:00 WIB, 5 Dec 2026. After the -11% quantum-warning flush to $50,855 ($2.64B liquidated), the $59,558\u2192$50,923 drop retraces 38.2% to $54,222 as forced selling exhausts and dip buyers return. Wrong on a daily close below $49,500 \u2014 then $44,000 opens.";

// ---------------------------------------------------------------------------
// Validation — the bounty gate requires UTF-8 text of 1-280 characters that
// names a specific BTC/USD price for 21:00 WIB, 5 Dec 2026. Fail loudly
// before writing anything so a bad entry can never be submitted.
// ---------------------------------------------------------------------------
const MAX_CHARS = 280;
const TARGET_TIME = "21:00 WIB, 5 Dec 2026";

function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(
      `Entry must be 1-${MAX_CHARS} characters, got ${length}.`,
    );
  }
  if (!/\$\d[\d,]*/.test(text)) {
    throw new Error("Entry must contain a dollar price (e.g. $54,222).");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (!text.startsWith("BTC/USD $54,222 at 21:00 WIB, 5 Dec 2026")) {
    throw new Error("Entry must open with the definite headline call.");
  }
  if (!text.includes(TARGET_TIME)) {
    throw new Error(`Entry must name the target time "${TARGET_TIME}".`);
  }
}

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${[...ENTRY].length} chars)`);
