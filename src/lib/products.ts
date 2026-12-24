import heroAsset from "@/assets/hero.jpg";
import craftAsset from "@/assets/craft.jpg";
import sirenImage from "@/assets/prod-1.jpg";
import bleedingHeartImage from "@/assets/prod-2.jpg";
import cyberSpineImage from "@/assets/prod-3.jpg";
import kittenClawImage from "@/assets/prod-4.jpg";
import ouroborosImage from "@/assets/prod-5.jpg";
import meltImage from "@/assets/prod-6.jpg";

export type Category = "Chainmaille" | "Layered Necklaces" | "Bracelets";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  tag: string;
  image: string;
  alt: string;
  description: string;
  detail: string;
}

export const categories = [
  { id: "all", label: "All Pieces" },
  { id: "chainmaille", label: "Chainmaille" },
  { id: "layered", label: "Layered Necklaces" },
  { id: "bracelets", label: "Bracelets" },
] as const;

export const chainLengths = ["38cm Choker", "42cm", "45cm", "50cm"] as const;

export const products: Product[] = [
  {
    id: "siren-byzantine",
    name: "Siren Byzantine Chainmaille Choker",
    price: 58,
    category: "Chainmaille",
    tag: "Bestseller",
    image: sirenImage,
    alt: "Hand-woven silver Byzantine chainmaille choker on black stone",
    description:
      "A dense, light-catching Byzantine weave with a sculptural pointed drop. Hand-woven ring by ring for a statement that still feels weightless.",
    detail: "316L stainless steel · Hand-woven in Athens",
  },
  {
    id: "bleeding-heart",
    name: "Bleeding Heart Garnet Drop Chain",
    price: 42,
    category: "Layered Necklaces",
    tag: "Pop-Up Favorite",
    image: bleedingHeartImage,
    alt: "Layered silver chains with a deep red garnet heart pendant",
    description:
      "A dark red garnet heart suspended from two contrasting steel chains. Soft romance with just enough bite.",
    detail: "Garnet pendant · 316L stainless steel",
  },
  {
    id: "cyber-spine",
    name: "Cyber Spine Heavy Weave Necklace",
    price: 64,
    category: "Chainmaille",
    tag: "Hand-Woven",
    image: cyberSpineImage,
    alt: "Heavy sculptural silver chainmaille necklace on dark metal",
    description:
      "An articulated heavy weave inspired by armor and machinery. Bold, tactile and made to move with you.",
    detail: "Heavy weave · 316L stainless steel",
  },
  {
    id: "kitten-claw",
    name: "Kitten Claw Double-Layer Chain",
    price: 38,
    category: "Layered Necklaces",
    tag: "New Drop",
    image: kittenClawImage,
    alt: "Double-layer silver necklace with pointed charms and a heart",
    description:
      "Two delicate layers, tiny claw charms and one polished heart. An easy entry into your everyday chain stack.",
    detail: "Double layer · 316L stainless steel",
  },
  {
    id: "ouroboros-cuff",
    name: "Ouroboros Steel Cuff Bracelet",
    price: 32,
    category: "Bracelets",
    tag: "Tarnish-Free",
    image: ouroborosImage,
    alt: "Sculptural silver Ouroboros serpent cuff on a black disc",
    description:
      "A serpent curls into an open cuff, detailed with subtle scales and a high-polish finish. Adjustable with a gentle squeeze.",
    detail: "Open cuff · 316L stainless steel",
  },
  {
    id: "melt-carabiner",
    name: "Melt Y2K Charm & Carabiner Chain",
    price: 46,
    category: "Layered Necklaces",
    tag: "Limited",
    image: meltImage,
    alt: "Mixed silver chains with heart carabiner and chrome charms",
    description:
      "Mixed chain weights, a heart carabiner and melting chrome charms. A little industrial, a little playful, entirely PURRR.",
    detail: "Mixed chains · Small-batch charms",
  },
];

export const heroImage = heroAsset;
export const craftImage = craftAsset;

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}
