import { applyDiscount, calculateSubtotal, type LineItem } from '../pricing/calculator';
import { formatCents } from '../pricing/formatter';

export interface OrderSummary {
  readonly itemCount: number;
  readonly subtotalCents: number;
  readonly totalCents: number;
  readonly displayTotal: string;
}

export function buildOrderSummary(
  items: readonly LineItem[],
  discountPercent = 0,
): OrderSummary {
  const subtotalCents = calculateSubtotal(items);
  const totalCents = applyDiscount(subtotalCents, discountPercent);
  return {
    itemCount: items.length,
    subtotalCents,
    totalCents,
    displayTotal: formatCents(totalCents),
  };
}
