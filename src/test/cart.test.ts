import { describe, expect, it } from "vitest";
import { products } from "@/lib/products";
import {
  cartSubtotal,
  productCartKey,
  shippingProgress,
  stackPrice,
  type CartItem,
} from "@/lib/cart";

describe("stack pricing", () => {
  it("takes exactly 15% off the selected necklaces", () => {
    const tiers = [
      { product: products[0]!, length: "38cm Choker" },
      { product: products[1]!, length: "45cm" },
    ];

    expect(stackPrice(tiers)).toBe(85);
  });
});

describe("shipping threshold", () => {
  it("keeps shipping locked below €65", () => {
    expect(shippingProgress(64.99)).toMatchObject({ unlocked: false, remaining: 0.01 });
  });

  it("unlocks free worldwide tracked shipping at €65", () => {
    expect(shippingProgress(65)).toMatchObject({ unlocked: true, remaining: 0, percentage: 100 });
  });
});

describe("bag calculations", () => {
  it("keeps identical products with different lengths on separate lines", () => {
    expect(productCartKey("siren-byzantine", "42cm")).not.toBe(
      productCartKey("siren-byzantine", "Custom 47cm"),
    );
  });

  it("multiplies discounted bundle lines by quantity", () => {
    const items: CartItem[] = [
      {
        key: "stack",
        name: "Custom Chain Stack",
        image: products[0]!.image,
        unitPrice: 85,
        originalUnitPrice: 100,
        quantity: 2,
        lengths: ["38cm Choker", "45cm"],
        isStack: true,
      },
    ];

    expect(cartSubtotal(items)).toBe(170);
  });
});
