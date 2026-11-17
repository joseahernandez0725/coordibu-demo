// Welcome discount: a first order over the minimum gets a percentage off.
export const WELCOME_RATE = 0.15;
export const WELCOME_MINIMUM = 30;

export function welcomeDiscount(total: number, firstOrder: boolean): number {
  if (!firstOrder || total < WELCOME_MINIMUM) {
    return 0;
  }
  return Math.round(total * WELCOME_RATE * 100) / 100;
}
