export interface LineItem {
  readonly unitPriceCents: number;
  readonly quantity: number;
}

export function calculateSubtotal(items: readonly LineItem[]): number {
  let total = 0;
  for (const item of items) {
    if (!Number.isSafeInteger(item.unitPriceCents) || item.unitPriceCents < 0) {
      throw new RangeError('unitPriceCents must be a non-negative safe integer');
    }
    if (!Number.isSafeInteger(item.quantity) || item.quantity < 0) {
      throw new RangeError('quantity must be a non-negative safe integer');
    }
    const lineTotal = item.unitPriceCents * item.quantity;
    if (!Number.isSafeInteger(lineTotal) || !Number.isSafeInteger(total + lineTotal)) {
      throw new RangeError('Subtotal exceeds safe integer range');
    }
    total += lineTotal;
  }
  return total;
}

export function applyDiscount(subtotalCents: number, discountPercent: number): number {
  if (!Number.isSafeInteger(subtotalCents) || subtotalCents < 0) {
    throw new RangeError('subtotalCents must be a non-negative safe integer');
  }
  if (!Number.isSafeInteger(discountPercent) || discountPercent < 0 || discountPercent > 100) {
    throw new RangeError('discountPercent must be an integer between 0 and 100');
  }
  const exactDiscount = (BigInt(subtotalCents) * BigInt(discountPercent) + 50n) / 100n;
  const remaining = BigInt(subtotalCents) - exactDiscount;
  return remaining > 0n ? Number(remaining) : 0;
}
