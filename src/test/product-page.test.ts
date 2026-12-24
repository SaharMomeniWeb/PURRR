import { describe, expect, it } from "vitest";
import { craftImage, products } from "@/lib/products";
import { buildGallery, clampQuantity, findProduct, MAX_QUANTITY, MIN_QUANTITY, relatedProducts } from "@/lib/product-page";

describe("findProduct", () => {
  it("finds every catalog product by id", () => {
    for (const product of products) expect(findProduct(product.id)).toBe(product);
  });

  it("returns undefined for an unknown id so the route can show not-found", () => {
    expect(findProduct("does-not-exist")).toBeUndefined();
    expect(findProduct("")).toBeUndefined();
  });
});

describe("clampQuantity", () => {
  it("stays within 1 to 10", () => {
    expect(clampQuantity(0)).toBe(MIN_QUANTITY);
    expect(clampQuantity(-3)).toBe(MIN_QUANTITY);
    expect(clampQuantity(5)).toBe(5);
    expect(clampQuantity(11)).toBe(MAX_QUANTITY);
  });

  it("handles fractions and non-numbers", () => {
    expect(clampQuantity(2.7)).toBe(2);
    expect(clampQuantity(Number.NaN)).toBe(MIN_QUANTITY);
  });
});

describe("buildGallery", () => {
  it("leads with the product's own photo and alt text", () => {
    for (const product of products) {
      const [first] = buildGallery(product);

      expect(first).toMatchObject({ src: product.image, alt: product.alt, fit: "cover" });
    }
  });

  it("only reuses existing photography, never an invented image", () => {
    for (const product of products) {
      const sources = buildGallery(product).map((slide) => slide.src);

      expect(sources.every((src) => src === product.image || src === craftImage)).toBe(true);
    }
  });

  it("gives every slide alt text, a unique id and a caption on non-product slides", () => {
    const slides = buildGallery(products[0]!);

    expect(slides.every((slide) => slide.alt.length > 0)).toBe(true);
    expect(new Set(slides.map((slide) => slide.id)).size).toBe(slides.length);
    expect(slides.filter((slide) => slide.id !== "product").every((slide) => Boolean(slide.caption))).toBe(true);
  });

  it("keeps the non-square studio photo uncropped", () => {
    expect(buildGallery(products[0]!).find((slide) => slide.src === craftImage)?.fit).toBe("contain");
  });
});

describe("relatedProducts", () => {
  it("never includes the product itself and respects the limit", () => {
    for (const product of products) {
      const related = relatedProducts(product, 3);

      expect(related).toHaveLength(3);
      expect(related.some((item) => item.id === product.id)).toBe(false);
    }
  });

  it("lists same-category pieces before everything else", () => {
    const necklace = products.find((product) => product.category === "Layered Necklaces")!;
    const sameCategoryCount = products.filter((item) => item.id !== necklace.id && item.category === necklace.category).length;
    const related = relatedProducts(necklace, 3);

    expect(related.slice(0, sameCategoryCount).every((item) => item.category === necklace.category)).toBe(true);
    expect(related.slice(sameCategoryCount).every((item) => item.category !== necklace.category)).toBe(true);
  });

  it("falls back to other categories when a category has too few pieces", () => {
    const cuff = products.find((product) => product.category === "Bracelets")!;
    const related = relatedProducts(cuff, 3);

    expect(related).toHaveLength(3);
    expect(related.every((item) => item.category !== "Bracelets")).toBe(true);
  });
});
