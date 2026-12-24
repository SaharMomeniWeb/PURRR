import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight, Droplets, Plus, ShieldCheck, Sparkles } from "lucide-react";
import { categories, formatPrice, type Product } from "@/lib/products";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/cart";
import { useCart } from "@/lib/cart-context";
import { buildGallery, findProduct, relatedProducts } from "@/lib/product-page";
import { ProductGallery } from "@/components/storefront/ProductGallery";
import { QuantitySelector } from "@/components/storefront/QuantitySelector";
import { isValidLength, LengthSelector } from "@/components/storefront/LengthSelector";
import { ProductCard } from "@/components/storefront/ProductCard";
import { QuickView } from "@/components/storefront/QuickView";
import { CartDrawer } from "@/components/storefront/CartDrawer";
import { CheckoutPreview } from "@/components/storefront/CheckoutPreview";
import { StoreFooter, StoreHeader } from "@/components/storefront/StoreChrome";

export const Route = createFileRoute("/products/$productId")({
  // Unknown ids fall through to the root "Page not found" screen.
  loader: ({ params }) => {
    const product = findProduct(params.productId);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const product = loaderData?.product;
    if (!product) return { meta: [] };
    return {
      meta: [
        { title: `${product.name} — PURRR` },
        { name: "description", content: product.description },
        { property: "og:title", content: `${product.name} — PURRR` },
        { property: "og:description", content: product.description },
        { property: "og:type", content: "product" },
        { property: "og:image", content: product.image },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  // Keyed so picking a related piece resets length, quantity and gallery position.
  return <ProductDetail key={product.id} product={product} />;
}

const trustPoints = [
  { icon: Droplets, title: "100% waterproof & sweatproof", text: "Shower, swim, dance. No green skin and no tarnishing." },
  { icon: ShieldCheck, title: "Hypoallergenic 316L steel", text: "Durable, skin-kind and made to stay beautifully silver." },
  { icon: Sparkles, title: "Made to order, just for you", text: "Your chosen length is woven and finished in our studio." },
];

function ProductDetail({ product }: { product: Product }) {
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
    updateQuantity,
    removeItem,
  } = useCart();
  const [length, setLength] = useState("38cm Choker");
  const [quantity, setQuantity] = useState(1);
  const [quickProduct, setQuickProduct] = useState<Product | null>(null);

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const lineTotal = Math.round(product.price * quantity * 100) / 100;
  const categoryId = categories.find((item) => item.label === product.category)?.id ?? "all";

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <StoreHeader itemCount={itemCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <section className="px-4 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-24 lg:px-10">
          <div className="mx-auto max-w-[1360px]">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase sm:mb-8">
              <Link to="/" search={{ category: "all" }} hash="shop" className="transition-colors hover:text-foreground">Shop</Link>
              <ChevronRight className="size-3" aria-hidden="true" />
              <Link to="/" search={{ category: categoryId }} hash="shop" className="transition-colors hover:text-foreground">{product.category}</Link>
              <ChevronRight className="size-3" aria-hidden="true" />
              <span aria-current="page" className="text-foreground">{product.name}</span>
            </nav>

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
              <div className="min-w-0 lg:sticky lg:top-32 lg:self-start">
                <ProductGallery slides={buildGallery(product)} tag={product.tag} />
              </div>

              <div className="flex min-w-0 flex-col">
                <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">{product.tag} · {product.category}</p>
                <h1 className="mt-4 font-display text-4xl leading-[0.98] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">{product.name}</h1>
                <p className="mt-5 font-mono text-2xl text-foreground">{formatPrice(product.price)}</p>
                <p className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground">{product.description}</p>
                <p className="mt-6 border-y border-border py-3 font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">{product.detail}</p>

                <div className="mt-7 space-y-6">
                  <LengthSelector idPrefix={`page-${product.id}`} value={length} onChange={setLength} />
                  <QuantitySelector idPrefix={`page-${product.id}`} value={quantity} onChange={setQuantity} />
                </div>

                <button
                  type="button"
                  disabled={!isValidLength(length)}
                  onClick={() => addProduct(product, length, quantity)}
                  className="button-chrome mt-8 flex min-h-13 w-full items-center justify-center gap-2 px-5 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus className="size-4" aria-hidden="true" />
                  Add to bag · {formatPrice(lineTotal)}
                </button>
                <p className="mt-3 text-center text-[11px] text-muted-foreground">Made to order · Free tracked shipping from {formatPrice(FREE_SHIPPING_THRESHOLD)}</p>

                <div className="mt-8 space-y-5 border-t border-border pt-8">
                  {trustPoints.map(({ icon: Icon, title, text }) => (
                    <div key={title} className="grid grid-cols-[36px_minmax(0,1fr)] gap-4">
                      <Icon className="size-5 text-primary" aria-hidden="true" />
                      <div>
                        <h2 className="font-mono text-[10px] tracking-[0.12em] text-foreground uppercase">{title}</h2>
                        <p className="mt-2 text-xs leading-5 text-muted-foreground">{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related-heading" className="border-t border-border px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
          <div className="mx-auto max-w-[1360px]">
            <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">Keep exploring · Drop 001</p>
            <h2 id="related-heading" className="mt-4 mb-9 font-display text-4xl leading-[0.9] tracking-[-0.04em] text-foreground sm:text-6xl">More to <span className="chrome-text italic">stack.</span></h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts(product).map((item) => <ProductCard key={item.id} product={item} onAdd={addProduct} onQuickView={setQuickProduct} />)}
            </div>
          </div>
        </section>
      </main>

      <StoreFooter />

      {quickProduct && <QuickView key={quickProduct.id} product={quickProduct} onClose={() => setQuickProduct(null)} onAdd={addProduct} />}
      <CartDrawer open={cartOpen} items={cart} giftNoteEnabled={giftNoteEnabled} giftNote={giftNote} onOpenChange={setCartOpen} onUpdateQuantity={updateQuantity} onRemove={removeItem} onGiftNoteEnabledChange={setGiftNoteEnabled} onGiftNoteChange={setGiftNote} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }} />
      {checkoutOpen && <CheckoutPreview items={cart} giftNote={giftNoteEnabled ? giftNote : ""} onClose={() => setCheckoutOpen(false)} />}
    </div>
  );
}
