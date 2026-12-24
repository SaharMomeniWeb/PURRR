import { describe, expect, it } from "vitest";
import { products, heroImage } from "@/lib/products";
import { cartSubtotal, productCartKey, type CartItem } from "@/lib/cart";
import {
  addProductLine,
  addStackLine,
  normalizeQuantity,
  removeLine,
  updateLineQuantity,
} from "@/lib/cart-actions";

const siren = products[0]!;
const heart = products[1]!;

describe("addProductLine", () => {
  it("adds a new line with the chosen quantity", () => {
    const items = addProductLine([], siren, "42cm", 3);

    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      key: productCartKey(siren.id, "42cm"),
      name: siren.name,
      image: siren.image,
      unitPrice: siren.price,
      quantity: 3,
      lengths: ["42cm"],
      isStack: false,
    });
  });

  it("defaults to one unit, matching the existing card and quick view behaviour", () => {
    expect(addProductLine([], siren, "45cm")[0]?.quantity).toBe(1);
  });

  it("merges the same product and length instead of duplicating the line", () => {
    const first = addProductLine([], siren, "42cm", 2);
    const second = addProductLine(first, siren, "42cm", 3);

    expect(second).toHaveLength(1);
    expect(second[0]?.quantity).toBe(5);
  });

  it("keeps different lengths of the same product on separate lines", () => {
    const items = addProductLine(addProductLine([], siren, "42cm"), siren, "45cm");

    expect(items.map((item) => item.key)).toEqual([productCartKey(siren.id, "42cm"), productCartKey(siren.id, "45cm")]);
  });

  it("does not mutate the previous cart", () => {
    const before = addProductLine([], siren, "42cm");
    const snapshot = JSON.stringify(before);
    addProductLine(before, siren, "42cm", 4);

    expect(JSON.stringify(before)).toBe(snapshot);
  });

  it("prices multi-quantity lines through the shared subtotal rules", () => {
    const items = addProductLine(addProductLine([], siren, "42cm", 2), heart, "45cm", 1);

    expect(cartSubtotal(items)).toBe(siren.price * 2 + heart.price);
  });
});

describe("normalizeQuantity", () => {
  it("falls back to one for zero, negative and non-numeric input", () => {
    expect(normalizeQuantity(0)).toBe(1);
    expect(normalizeQuantity(-4)).toBe(1);
    expect(normalizeQuantity(Number.NaN)).toBe(1);
    expect(normalizeQuantity(Number.POSITIVE_INFINITY)).toBe(1);
  });

  it("keeps whole units only", () => {
    expect(normalizeQuantity(2.9)).toBe(2);
  });
});

describe("stack, update and remove lines", () => {
  const tiers = [
    { product: siren, length: "38cm Choker" },
    { product: heart, length: "45cm" },
  ];

  it("adds a discounted stack line and merges a repeat of the same stack", () => {
    const once = addStackLine([], tiers, heroImage);
    const twice = addStackLine(once, tiers, heroImage);

    expect(once[0]).toMatchObject({ isStack: true, unitPrice: 85, originalUnitPrice: 100, quantity: 1, image: siren.image });
    expect(twice).toHaveLength(1);
    expect(twice[0]?.quantity).toBe(2);
  });

  it("uses the fallback image for an empty stack", () => {
    expect(addStackLine([], [], heroImage)[0]?.image).toBe(heroImage);
  });

  it("changes quantity and drops a line that reaches zero", () => {
    const items: CartItem[] = addProductLine([], siren, "42cm", 2);
    const key = items[0]!.key;

    expect(updateLineQuantity(items, key, 1)[0]?.quantity).toBe(3);
    expect(updateLineQuantity(items, key, -2)).toEqual([]);
  });

  it("removes only the requested line", () => {
    const items = addProductLine(addProductLine([], siren, "42cm"), heart, "45cm");

    expect(removeLine(items, items[0]!.key).map((item) => item.name)).toEqual([heart.name]);
  });
});
