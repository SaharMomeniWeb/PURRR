import { Link } from "@tanstack/react-router";
import { ShoppingBag, Sparkles } from "lucide-react";
import { categories } from "@/lib/products";

interface StoreHeaderProps {
  itemCount: number;
  onOpenCart: () => void;
  /** Category id to highlight in the nav (none by default). */
  activeCategory?: string;
}

/** Same header as the homepage, for pages that live outside it. */
export function StoreHeader({ itemCount, onOpenCart, activeCategory }: StoreHeaderProps) {
  return (
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
        <div className="overflow-hidden border-b border-border bg-primary px-3 py-2 text-primary-foreground">
          <p className="text-center font-mono text-[8px] leading-4 font-bold tracking-[0.06em] sm:text-[10px] sm:whitespace-nowrap sm:tracking-[0.14em]">HANDCRAFTED IN GREECE 🇬🇷 • 316L TARNISH-FREE STAINLESS STEEL • WORLDWIDE SHIPPING ✈️</p>
        </div>
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid h-[72px] grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
            <Link to="/" search={{ category: "all" }} aria-label="PURRR home" className="group flex w-fit items-center gap-2">
              <span className="chrome-text font-display text-[38px] leading-none font-semibold tracking-[-0.06em] italic">PURRR</span>
              <Sparkles className="size-4 text-primary transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
            </Link>
            <nav aria-label="Product categories" className="hidden items-center gap-7 lg:flex">
              {categories.map((item) => (
                <Link key={item.id} to="/" search={{ category: item.id }} hash="shop" className={`relative py-3 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap uppercase transition-colors after:absolute after:right-0 after:bottom-1 after:left-0 after:h-px after:bg-primary after:transition-transform ${activeCategory === item.id ? "text-primary after:scale-x-100" : "text-muted-foreground after:scale-x-0 hover:text-foreground"}`}>{item.label}</Link>
              ))}
            </nav>
            <div className="flex justify-end">
              <button type="button" onClick={onOpenCart} className="flex min-h-10 items-center gap-2 border border-border bg-card px-3 font-mono text-[10px] tracking-[0.1em] text-foreground uppercase transition-colors hover:border-primary sm:px-4" aria-label={`Open shopping bag with ${itemCount} items`}>
                <ShoppingBag className="size-4 text-primary" aria-hidden="true" />
                <span className="hidden sm:inline">Bag</span>
                <span className="flex min-w-5 items-center justify-center bg-primary px-1.5 py-0.5 text-[9px] text-primary-foreground">{itemCount}</span>
              </button>
            </div>
          </div>
          <nav aria-label="Mobile product categories" className="flex gap-5 overflow-x-auto border-t border-border py-3 lg:hidden">
            {categories.map((item) => (
              <Link key={item.id} to="/" search={{ category: item.id }} hash="shop" className={`font-mono text-[9px] tracking-[0.1em] whitespace-nowrap uppercase ${activeCategory === item.id ? "text-primary" : "text-muted-foreground"}`}>{item.label}</Link>
            ))}
          </nav>
        </div>
      </header>
  );
}

export function StoreFooter() {
  return (
      <footer className="border-t border-border px-4 py-8 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="chrome-text font-display text-5xl leading-none font-semibold tracking-[-0.06em] italic">PURRR</p><p className="mt-3 text-xs text-muted-foreground">Independent jewelry · Handmade in Greece · Worldwide</p></div>
          <div className="font-mono text-[9px] leading-5 tracking-[0.1em] text-muted-foreground uppercase sm:text-right"><p>316L stainless steel · No tarnish</p><p>© 2026 PURRR · <a href="https://www.instagram.com/purrr_jwlr/" target="_blank" rel="noreferrer" className="text-primary">Instagram</a></p></div>
        </div>
      </footer>
  );
}
