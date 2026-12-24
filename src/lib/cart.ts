import type { Product } from "@/lib/products";

export const FREE_SHIPPING_THRESHOLD = 65;
export const STACK_DISCOUNT_RATE = 0.15;

export interface CartItem {
  key: string;
  name: string;
  image: string;
  unitPrice: number;
  originalUnitPrice?: number;
  quantity: number;
  lengths: string[];
  isStack: boolean;
}

export interface StackTier {
  product: Product;
  length: string;
}

export function productCartKey(productId: string, length: string) {
  return `${productId}::${length}`;
}

export function stackCartKey(tiers: StackTier[]) {
  return `stack::${tiers
    .map((tier) => `${tier.product.id}:${tier.length}`)
    .join("|")}`;
}

export function stackFullPrice(tiers: StackTier[]) {
  return tiers.reduce((total, tier) => total + tier.product.price, 0);
}

export function stackPrice(tiers: StackTier[]) {
  return Math.round(stackFullPrice(tiers) * (1 - STACK_DISCOUNT_RATE) * 100) / 100;
}

export function cartSubtotal(items: CartItem[]) {
  return Math.round(items.reduce((total, item) => total + item.unitPrice * item.quantity, 0) * 100) / 100;
}

export function shippingProgress(subtotal: number) {
  const remaining = Math.max(0, Math.round((FREE_SHIPPING_THRESHOLD - subtotal) * 100) / 100);
  return {
    unlocked: subtotal >= FREE_SHIPPING_THRESHOLD,
    remaining,
    percentage: Math.min(100, Math.max(0, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)),
  };
}
