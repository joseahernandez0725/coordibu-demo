// Sales tax by region. A region not in the table pays the default rate.
const RATES: Record<string, number> = { north: 0.07, south: 0.05, east: 0.06, west: 0.04 };
const DEFAULT_RATE = 0.06;

export function salesTax(subtotal: number, region: string): number {
  const rate = RATES[region] ?? DEFAULT_RATE;
  return Math.round(subtotal * rate * 100) / 100;
}
