import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, Droplets, Instagram, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";
import { categories, craftImage, formatPrice, heroImage, products, type Product } from "@/lib/products";
import { cartSubtotal } from "@/lib/cart";
import { useCart } from "@/lib/cart-context";
import { ProductCard } from "@/components/storefront/ProductCard";
import { QuickView } from "@/components/storefront/QuickView";
import { StackBuilder } from "@/components/storefront/StackBuilder";
import { CartDrawer } from "@/components/storefront/CartDrawer";
import { CheckoutPreview } from "@/components/storefront/CheckoutPreview";

export const Route = createFileRoute("/")({
  validateSearch: (search): { category: string } => ({
    category: typeof search["category"] === "string" ? search["category"] : "all",
  }),
  head: () => ({
    meta: [
      { title: "PURRR — Heavy Metal, Soft Chaos." },
      { name: "description", content: "Handcrafted 316L stainless steel and chainmaille jewelry, made in Greece and shipped worldwide. Find your length or build a custom stack." },
      { property: "og:title", content: "PURRR — Heavy Metal, Soft Chaos." },
      { property: "og:description", content: "Waterproof, hypoallergenic chainmaille and steel jewelry, hand-woven in Athens." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { category } = Route.useSearch();
  const {
    cart,
    cartOpen,
    setCartOpen,
    checkoutOpen,
    setCheckoutOpen,
    giftNoteEnabled,
    setGiftNoteEnabled,
    giftNote,
    setGiftNote,
    addProduct,
    addStack,
    updateQuantity,
    removeItem,
  } = useCart();
  const [quickProduct, setQuickProduct] = useState<Product | null>(null);

  const visibleProducts = products.filter((product) => {
    if (category === "chainmaille") return product.category === "Chainmaille";
    if (category === "layered") return product.category === "Layered Necklaces";
    if (category === "bracelets") return product.category === "Bracelets";
    return true;
  });
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartSubtotal(cart);

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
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
                <Link key={item.id} to="/" search={{ category: item.id }} hash="shop" className={`relative py-3 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap uppercase transition-colors after:absolute after:right-0 after:bottom-1 after:left-0 after:h-px after:bg-primary after:transition-transform ${category === item.id ? "text-primary after:scale-x-100" : "text-muted-foreground after:scale-x-0 hover:text-foreground"}`}>{item.label}</Link>
              ))}
            </nav>
            <div className="flex justify-end">
              <button type="button" onClick={() => setCartOpen(true)} className="flex min-h-10 items-center gap-2 border border-border bg-card px-3 font-mono text-[10px] tracking-[0.1em] text-foreground uppercase transition-colors hover:border-primary sm:px-4" aria-label={`Open shopping bag with ${itemCount} items`}>
                <ShoppingBag className="size-4 text-primary" aria-hidden="true" />
                <span className="hidden sm:inline">Bag</span>
                <span className="flex min-w-5 items-center justify-center bg-primary px-1.5 py-0.5 text-[9px] text-primary-foreground">{itemCount}</span>
              </button>
            </div>
          </div>
          <nav aria-label="Mobile product categories" className="flex gap-5 overflow-x-auto border-t border-border py-3 lg:hidden">
            {categories.map((item) => (
              <Link key={item.id} to="/" search={{ category: item.id }} hash="shop" className={`font-mono text-[9px] tracking-[0.1em] whitespace-nowrap uppercase ${category === item.id ? "text-primary" : "text-muted-foreground"}`}>{item.label}</Link>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="relative border-b border-border">
          <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:linear-gradient(to_right,black,transparent_75%)]" />
          <div className="relative mx-auto grid max-w-[1440px] lg:min-h-[720px] lg:grid-cols-[1.06fr_0.94fr]">
            <div className="flex flex-col justify-center px-4 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
              <div className="hero-reveal flex items-center gap-3 font-mono text-[9px] tracking-[0.17em] text-primary uppercase sm:text-[10px]">
                <span className="h-px w-8 bg-primary" /> Small-batch · Hand-woven in Athens
              </div>
              <h1 className="hero-reveal hero-delay-1 mt-7 max-w-3xl font-display text-[clamp(4.5rem,10vw,9rem)] leading-[0.78] tracking-[-0.065em] text-foreground">
                Heavy Metal,<br /><span className="chrome-text font-medium italic">Soft Chaos.</span>
              </h1>
              <p className="hero-reveal hero-delay-2 mt-8 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">Waterproof, hypoallergenic stainless steel meets intricate chainmaille. Made to order in Greece for soft hearts with sharp edges.</p>
              <div className="hero-reveal hero-delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
                <Link to="/" search={{ category: "all" }} hash="shop" className="button-chrome flex min-h-13 items-center justify-center gap-3 px-7 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-transform hover:-translate-y-0.5">Shop the drop <ArrowDownRight className="size-4" aria-hidden="true" /></Link>
                <a href="#stack-builder" className="flex min-h-13 items-center justify-center gap-3 border border-muted-foreground/50 px-7 font-mono text-[11px] tracking-[0.12em] text-foreground uppercase transition-colors hover:border-primary hover:text-primary">Build your layer stack <ArrowRight className="size-4" aria-hidden="true" /></a>
              </div>
              <div className="hero-reveal hero-delay-3 mt-12 grid max-w-lg grid-cols-3 border-y border-border py-4">
                <div><p className="font-mono text-[10px] text-foreground">316L</p><p className="mt-1 text-[10px] text-muted-foreground">Stainless steel</p></div>
                <div className="border-x border-border px-4"><p className="font-mono text-[10px] text-foreground">NO TARNISH</p><p className="mt-1 text-[10px] text-muted-foreground">Wear it everywhere</p></div>
                <div className="pl-4"><p className="font-mono text-[10px] text-foreground">SMALL BATCH</p><p className="mt-1 text-[10px] text-muted-foreground">Made for you</p></div>
              </div>
            </div>

            <div className="relative min-h-[540px] border-t border-border p-4 sm:min-h-[680px] sm:p-8 lg:border-t-0 lg:border-l lg:p-10">
              <div className="hero-image relative h-full min-h-[500px] overflow-hidden border border-border bg-card sm:min-h-[610px]">
                <img src={heroImage} alt="Model wearing a hand-woven PURRR chainmaille choker and layered steel chains" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
                <div className="absolute inset-0 bg-linear-to-t from-background/55 via-transparent to-transparent" />
                <span className="absolute top-4 right-4 border border-foreground/25 bg-background/75 px-3 py-2 font-mono text-[9px] tracking-[0.14em] text-foreground backdrop-blur-md">DROP / 001</span>
                <div className="float-tag absolute right-4 bottom-5 left-4 flex items-center justify-between gap-3 border border-foreground/20 bg-background/85 px-4 py-3 backdrop-blur-xl sm:right-auto sm:left-6">
                  <span className="font-mono text-[9px] tracking-[0.13em] text-foreground">316L STAINLESS STEEL · WATERPROOF</span>
                  <Droplets className="size-4 shrink-0 text-primary" aria-hidden="true" />
                </div>
              </div>
              <span className="absolute -bottom-5 -left-5 hidden font-display text-[120px] leading-none text-primary/15 italic select-none lg:block">P</span>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-2 border-b border-border bg-card/40 font-mono text-[9px] tracking-[0.12em] uppercase sm:grid-cols-4">
          {["Waterproof forever", "Hand-woven slowly", "Small-batch magic", "Worldwide delivery"].map((item, index) => <div key={item} className={`px-3 py-4 text-center text-muted-foreground ${index % 2 === 0 ? "border-r border-border" : ""} ${index < 2 ? "border-b border-border sm:border-b-0" : ""} ${index === 1 ? "sm:border-r" : ""} ${index === 2 ? "sm:border-r" : ""}`}><span className="mr-2 text-primary">✦</span>{item}</div>)}
        </div>

        <section id="shop" className="scroll-mt-36 px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-[1360px]">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">The current obsession · Drop 001</p>
                <h2 className="mt-4 font-display text-5xl leading-[0.9] tracking-[-0.04em] text-foreground sm:text-7xl">Wear your <span className="italic">soft</span> side<br />with sharp edges.</h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-muted-foreground">Every piece is made to order. Choose your length now, skip the sizing DMs later.</p>
            </div>

            <div className="my-9 flex gap-2 overflow-x-auto border-y border-border py-4" role="tablist" aria-label="Filter products">
              {categories.map((item) => {
                const active = category === item.id;
                return <Link key={item.id} to="/" search={{ category: item.id }} role="tab" aria-selected={active} className={`min-h-9 shrink-0 border px-4 py-2 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-muted-foreground hover:text-foreground"}`}>{item.label}</Link>;
              })}
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addProduct} onQuickView={setQuickProduct} />)}
            </div>
          </div>
        </section>

        <section id="stack-builder" className="scroll-mt-36 border-y border-border bg-secondary/20 px-4 py-20 sm:px-6 sm:py-24 lg:px-10">
          <div className="mx-auto max-w-[1360px]">
            <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">The more, the better · Save 15%</p>
                <h2 className="mt-4 font-display text-5xl leading-[0.9] tracking-[-0.04em] text-foreground sm:text-7xl">Build your <span className="chrome-text italic">chain stack.</span></h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-muted-foreground">Pick two or three. Choose the drop of every layer. We’ll take 15% off the whole beautiful mess.</p>
            </div>
            <StackBuilder onAdd={addStack} />
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-[1360px] border border-border lg:grid-cols-2">
            <div className="relative min-h-[400px] overflow-hidden border-b border-border lg:border-r lg:border-b-0">
              <img src={craftImage} alt="Jewelry maker hand-weaving stainless steel rings with pliers in an Athens studio" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-background/65 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-mono text-[9px] tracking-[0.16em] text-foreground uppercase">Athens, Greece · Made slowly by hand</p>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
              <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">Soft on skin. Hard to kill.</p>
              <h2 className="mt-5 font-display text-5xl leading-[0.9] tracking-[-0.04em] text-foreground sm:text-6xl">Made by hand.<br /><span className="italic">Lived in daily.</span></h2>
              <p className="mt-6 text-sm leading-7 text-muted-foreground">Each ring is opened, woven and closed by hand in our small Athens studio. No production line. No plated-metal panic. Just intricate, small-batch pieces built for real life.</p>
              <div className="mt-8 space-y-5">
                <div className="grid grid-cols-[36px_minmax(0,1fr)] gap-4"><Droplets className="size-5 text-primary" aria-hidden="true" /><div><h3 className="font-mono text-[10px] tracking-[0.12em] text-foreground uppercase">100% waterproof & sweatproof</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">Shower, swim, dance. No green skin and no tarnishing.</p></div></div>
                <div className="grid grid-cols-[36px_minmax(0,1fr)] gap-4"><ShieldCheck className="size-5 text-primary" aria-hidden="true" /><div><h3 className="font-mono text-[10px] tracking-[0.12em] text-foreground uppercase">Hypoallergenic 316L steel</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">Durable, skin-kind and made to stay beautifully silver.</p></div></div>
                <div className="grid grid-cols-[36px_minmax(0,1fr)] gap-4"><Sparkles className="size-5 text-primary" aria-hidden="true" /><div><h3 className="font-mono text-[10px] tracking-[0.12em] text-foreground uppercase">Made to order, just for you</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">Your chosen length is woven and finished in our studio.</p></div></div>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-6 grid max-w-[1360px] border border-border bg-card/45 md:grid-cols-[1fr_1fr_auto]">
            <div className="border-b border-border p-6 md:border-r md:border-b-0"><p className="font-mono text-[9px] tracking-[0.18em] text-primary uppercase">Next live pop-up</p><h3 className="mt-3 font-display text-3xl text-foreground">Meet us in real life.</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">Date and location are announced on Instagram.</p></div>
            <div className="border-b border-border p-6 md:border-b-0"><p className="font-mono text-[9px] tracking-[0.18em] text-primary uppercase">Worldwide drops</p><h3 className="mt-3 font-display text-3xl text-foreground">Small batches, big feelings.</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">New pieces and restocks land here first.</p></div>
            <a href="https://www.instagram.com/purrr_jwlr/" target="_blank" rel="noreferrer" className="group flex min-h-28 items-center justify-center gap-3 bg-primary/10 px-7 font-mono text-[10px] tracking-[0.12em] text-primary uppercase transition-colors hover:bg-primary hover:text-primary-foreground">@purrr_jwlr <Instagram className="size-4 transition-transform group-hover:-rotate-12" aria-hidden="true" /><span className="sr-only">on Instagram (opens in a new tab)</span></a>
          </div>
        </section>

        <section className="border-t border-border px-4 py-16 text-center sm:px-6 sm:py-24">
          <p className="font-mono text-[10px] tracking-[0.2em] text-primary uppercase">Your neck called. It wants trouble.</p>
          <h2 className="mx-auto mt-5 max-w-4xl font-display text-6xl leading-[0.85] tracking-[-0.05em] text-foreground sm:text-8xl">Get into <span className="chrome-text italic">heavy metal.</span></h2>
          <Link to="/" search={{ category: "all" }} hash="shop" className="button-chrome mt-8 inline-flex min-h-12 items-center justify-center gap-3 px-8 font-mono text-[11px] font-bold tracking-[0.14em] uppercase">Shop all pieces <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </section>
      </main>

      <footer className="border-t border-border px-4 py-8 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="chrome-text font-display text-5xl leading-none font-semibold tracking-[-0.06em] italic">PURRR</p><p className="mt-3 text-xs text-muted-foreground">Independent jewelry · Handmade in Greece · Worldwide</p></div>
          <div className="font-mono text-[9px] leading-5 tracking-[0.1em] text-muted-foreground uppercase sm:text-right"><p>316L stainless steel · No tarnish</p><p>© 2026 PURRR · <a href="https://www.instagram.com/purrr_jwlr/" target="_blank" rel="noreferrer" className="text-primary">Instagram</a></p></div>
        </div>
      </footer>

      {quickProduct && <QuickView key={quickProduct.id} product={quickProduct} onClose={() => setQuickProduct(null)} onAdd={addProduct} />}
      <CartDrawer open={cartOpen} items={cart} giftNoteEnabled={giftNoteEnabled} giftNote={giftNote} onOpenChange={setCartOpen} onUpdateQuantity={updateQuantity} onRemove={removeItem} onGiftNoteEnabledChange={setGiftNoteEnabled} onGiftNoteChange={setGiftNote} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }} />
      {checkoutOpen && <CheckoutPreview items={cart} giftNote={giftNoteEnabled ? giftNote : ""} onClose={() => setCheckoutOpen(false)} />}
    </div>
  );
}
