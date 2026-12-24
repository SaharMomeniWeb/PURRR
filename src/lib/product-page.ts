import { craftImage, products, type Product } from "@/lib/products";

export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 10;

export function clampQuantity(value: number) {
  if (!Number.isFinite(value)) return MIN_QUANTITY;
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.floor(value)));
}

export function findProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export interface GallerySlide {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  /** "cover" fills the square frame; "contain" keeps a non-square photo uncropped. */
  fit: "cover" | "contain";
}

/**
 * Every product currently has a single photograph, so the second slide reuses the
 * existing studio photo (clearly captioned as the making process, not the product).
 * When per-product photos exist, add them here without touching the gallery component.
 */
export function buildGallery(product: Product): GallerySlide[] {
  return [
    { id: "product", src: product.image, alt: product.alt, fit: "cover" },
    {
      id: "studio",
      src: craftImage,
      alt: "Jewelry maker hand-weaving stainless steel rings with pliers in an Athens studio",
      caption: "Made slowly by hand · Athens, Greece",
      fit: "contain",
    },
  ];
}

/** Same-category pieces first, then the rest of the catalog; never the product itself. */
export function relatedProducts(product: Product, limit = 3): Product[] {
  const others = products.filter((item) => item.id !== product.id);
  const sameCategory = others.filter((item) => item.category === product.category);
  const rest = others.filter((item) => item.category !== product.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
