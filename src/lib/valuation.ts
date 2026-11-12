/** Money and valuation rules for Swappoint. All amounts are whole Naira. */

export type ValueRange = { low: number; high: number };
export type Confidence = "High" | "Medium" | "Low";

export function formatNaira(amount: number): string {
  const sign = amount < 0 ? "-" : "";
  return `${sign}₦${Math.abs(Math.round(amount)).toLocaleString("en-NG")}`;
}

/** Compact form for tight spaces: ₦18.5M, ₦950K. */
export function formatNairaCompact(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? "-" : "";
  if (abs >= 1_000_000) return `${sign}₦${trim(abs / 1_000_000)}M`;
  if (abs >= 1_000) return `${sign}₦${trim(abs / 1_000)}K`;
  return `${sign}₦${abs}`;
}

function trim(n: number) {
  return n.toFixed(n >= 100 ? 0 : 1).replace(/\.0$/, "");
}

export function rangeMidpoint(range: ValueRange): number {
  return Math.round((range.low + range.high) / 2);
}

export function formatRange(range: ValueRange, compact = false): string {
  const f = compact ? formatNairaCompact : formatNaira;
  return `${f(range.low)} – ${f(range.high)}`;
}

/** Cash Difference = Offered Value − Requested Value. */
export function cashDifference(offeredValue: number, requestedValue: number): number {
  return offeredValue - requestedValue;
}

/** Who has to add cash to balance a swap, given the cash difference. */
export function describeCashDifference(diff: number): {
  payer: "offerer" | "receiver" | "none";
  amount: number;
} {
  if (diff < 0) return { payer: "offerer", amount: -diff };
  if (diff > 0) return { payer: "receiver", amount: diff };
  return { payer: "none", amount: 0 };
}

/** No listing goes Active without an AI valuation. */
export function canPublish(draft: { aiValue?: ValueRange | null }): boolean {
  return !!draft.aiValue && draft.aiValue.low > 0 && draft.aiValue.high >= draft.aiValue.low;
}
