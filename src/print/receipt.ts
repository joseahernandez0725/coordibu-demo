// Plain-text receipt: one line per item, then the total.
export interface Line {
  name: string;
  price: number;
}

export function receipt(lines: Line[]): string {
  const row = (name: string, price: number) => name.padEnd(20) + price.toFixed(2).padStart(8);
  const total = lines.reduce((sum, l) => sum + l.price, 0);
  return [...lines.map((l) => row(l.name, l.price)), "-".repeat(28), row("Total", total)].join("\n");
}
