import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Eye, Plus } from "lucide-react";
import { formatPrice, type Product } from "@/lib/products";
import { isValidLength, LengthSelector } from "./LengthSelector";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product, length: string) => void;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onAdd, onQuickView }: ProductCardProps) {
  const [length, setLength] = useState("38cm Choker");

  return (
    <article className="group flex h-full flex-col border border-border bg-card/50 transition-colors duration-300 hover:border-muted-foreground/60">
      <div className="relative aspect-square w-full overflow-hidden border-b border-border bg-secondary">
        <Link to="/products/$productId" params={{ productId: product.id }} tabIndex={-1} aria-hidden="true" className="block h-full w-full">
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
        </Link>
        <span className="absolute top-3 left-3 border border-primary/40 bg-background/85 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-primary uppercase backdrop-blur-md">
          {product.tag}
        </span>
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="absolute right-3 bottom-3 flex min-h-9 items-center gap-2 border border-foreground/20 bg-background/85 px-3 font-mono text-[10px] tracking-wide text-foreground uppercase backdrop-blur-md transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Eye className="size-3.5" aria-hidden="true" />
          Quick view
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-5 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="min-w-0">
            <p className="mb-1.5 font-mono text-[9px] tracking-[0.16em] text-muted-foreground uppercase">{product.category}</p>
            <h3 className="font-display text-[23px] leading-[1.05] text-foreground">
              <Link to="/products/$productId" params={{ productId: product.id }} className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{product.name}</Link>
            </h3>
          </div>
          <p className="shrink-0 pt-5 font-mono text-sm text-foreground">{formatPrice(product.price)}</p>
        </div>

        <div className="mt-auto space-y-4">
          <LengthSelector idPrefix={`card-${product.id}`} value={length} onChange={setLength} compact />
          <button
            type="button"
            disabled={!isValidLength(length)}
            onClick={() => onAdd(product, length)}
            className="button-chrome flex min-h-11 w-full items-center justify-center gap-2 px-4 font-mono text-[11px] font-bold tracking-[0.12em] uppercase transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add to bag
          </button>
        </div>
      </div>
    </article>
  );
}
