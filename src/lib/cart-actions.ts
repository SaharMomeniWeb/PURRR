import {
  productCartKey,
  stackCartKey,
  stackFullPrice,
  stackPrice,
  type CartItem,
  type StackTier,
} from "@/lib/cart";
import type { Product } from "@/lib/products";

/** Whole units only; anything non-numeric or below 1 counts as a single unit. */
export function normalizeQuantity(quantity: number) {
  return Number.isFinite(quantity) ? Math.max(1, Math.floor(quantity)) : 1;
}

export function addProductLine(items: CartItem[], product: Product, length: string, quantity = 1): CartItem[] {
  const amount = normalizeQuantity(quantity);
  const key = productCartKey(product.id, length);
  const existing = items.find((item) => item.key === key);
  if (existing) return items.map((item) => (item.key === key ? { ...item, quantity: item.quantity + amount } : item));
  return [
    ...items,
    { key, name: product.name, image: product.image, unitPrice: product.price, quantity: amount, lengths: [length], isStack: false },
  ];
}

export function addStackLine(items: CartItem[], tiers: StackTier[], fallbackImage: string): CartItem[] {
  const key = stackCartKey(tiers);
  const existing = items.find((item) => item.key === key);
  if (existing) return items.map((item) => (item.key === key ? { ...item, quantity: item.quantity + 1 } : item));
  return [
    ...items,
    {
      key,
      name: `Custom ${tiers.length}-Piece Chain Stack`,
      image: tiers[0]?.product.image ?? fallbackImage,
      unitPrice: stackPrice(tiers),
      originalUnitPrice: stackFullPrice(tiers),
      quantity: 1,
      lengths: tiers.map((tier) => tier.length),
      isStack: true,
    },
  ];
}

export function updateLineQuantity(items: CartItem[], key: string, delta: number): CartItem[] {
  return items
    .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
    .filter((item) => item.quantity > 0);
}

export function removeLine(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => item.key !== key);
}
