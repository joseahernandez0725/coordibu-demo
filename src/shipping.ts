// Shipping cost by weight (kg).
// Up to 1 kg ships at the base price; each extra kg, or part of one, adds to it.
const BASE_PRICE         = 4.5;
const PRICE_PER_EXTRA_KG = 1.25;

export function shippingCost(
  weightKg: number
): number {
  const extra = Math.max(0, Math.ceil(weightKg - 1));
  return BASE_PRICE + extra * PRICE_PER_EXTRA_KG;
}
