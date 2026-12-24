import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Layers3, Plus } from "lucide-react";
import { formatPrice, products, type Product } from "@/lib/products";
import { stackFullPrice, stackPrice, type StackTier } from "@/lib/cart";
import { isValidLength, LengthSelector } from "./LengthSelector";

interface StackBuilderProps {
  onAdd: (tiers: StackTier[]) => void;
}

const stackProducts = products.filter((product) => product.category !== "Bracelets");

export function StackBuilder({ onAdd }: StackBuilderProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [lengths, setLengths] = useState<Record<string, string>>({});

  const selectedProducts = stackProducts.filter((product) => selectedIds.includes(product.id));
  const tiers = selectedProducts.map((product, index) => ({
    product,
    length: lengths[product.id] ?? (index === 0 ? "38cm Choker" : index === 1 ? "45cm" : "50cm"),
  }));
  const allLengthsValid = tiers.every((tier) => isValidLength(tier.length));

  function toggleProduct(product: Product) {
    setSelectedIds((current) => {
      if (current.includes(product.id)) return current.filter((id) => id !== product.id);
      if (current.length >= 3) return current;
      return [...current, product.id];
    });
  }

  return (
    <div className="border border-border bg-card/45">
      <div className="grid border-b border-border sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setStep(1)}
          className={`flex items-center gap-3 border-b border-border px-5 py-4 text-left sm:border-r sm:border-b-0 ${step === 1 ? "bg-primary/10" : "bg-transparent"}`}
        >
          <span className={`flex size-7 items-center justify-center border font-mono text-[10px] ${step === 1 ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>01</span>
          <span>
            <span className="block font-mono text-[10px] tracking-[0.14em] text-foreground uppercase">Pick your pieces</span>
            <span className="mt-1 block text-xs text-muted-foreground">Choose any 2 or 3</span>
          </span>
        </button>
        <button
          type="button"
          disabled={selectedIds.length < 2}
          onClick={() => setStep(2)}
          className={`flex items-center gap-3 px-5 py-4 text-left disabled:cursor-not-allowed disabled:opacity-45 ${step === 2 ? "bg-primary/10" : "bg-transparent"}`}
        >
          <span className={`flex size-7 items-center justify-center border font-mono text-[10px] ${step === 2 ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>02</span>
          <span>
            <span className="block font-mono text-[10px] tracking-[0.14em] text-foreground uppercase">Set your layers</span>
            <span className="mt-1 block text-xs text-muted-foreground">Make every length yours</span>
          </span>
        </button>
      </div>

      {step === 1 ? (
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-primary uppercase">Your stack, your rules</p>
              <h3 className="mt-2 font-display text-3xl text-foreground">Choose your chaos.</h3>
            </div>
            <span className="shrink-0 border border-border px-3 py-2 font-mono text-[10px] text-muted-foreground">{selectedIds.length} / 3 selected</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {stackProducts.map((product) => {
              const selected = selectedIds.includes(product.id);
              const disabled = !selected && selectedIds.length >= 3;
              return (
                <button
                  type="button"
                  key={product.id}
                  aria-pressed={selected}
                  disabled={disabled}
                  onClick={() => toggleProduct(product)}
                  className={`group relative border text-left transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${selected ? "border-primary bg-primary/5" : "border-border bg-background hover:border-muted-foreground"}`}
                >
                  <div className="aspect-square w-full overflow-hidden border-b border-border">
                    <img src={product.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <span className={`absolute top-2 right-2 flex size-7 items-center justify-center border ${selected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background/85 text-foreground"}`}>
                    {selected ? <Check className="size-3.5" aria-hidden="true" /> : <Plus className="size-3.5" aria-hidden="true" />}
                  </span>
                  <span className="block p-3">
                    <span className="block min-h-10 text-xs leading-5 text-foreground">{product.name}</span>
                    <span className="mt-2 block font-mono text-[11px] text-muted-foreground">{formatPrice(product.price)}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-border pt-5 sm:flex-row sm:items-center">
            <p className="text-xs leading-5 text-muted-foreground">Mix chainmaille with delicate layers. Your 15% bundle saving appears at the next step.</p>
            <button
              type="button"
              disabled={selectedIds.length < 2}
              onClick={() => setStep(2)}
              className="button-chrome flex min-h-11 w-full shrink-0 items-center justify-center gap-2 px-6 font-mono text-[10px] font-bold tracking-[0.12em] uppercase disabled:cursor-not-allowed disabled:opacity-35 sm:w-auto"
            >
              Set lengths <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4 p-4 sm:p-6 lg:p-8">
            {tiers.map((tier, index) => (
              <div key={tier.product.id} className="grid gap-4 border border-border bg-background p-4 sm:grid-cols-[72px_minmax(0,1fr)]">
                <img src={tier.product.image} alt="" className="aspect-square size-[72px] w-full object-cover" />
                <div className="min-w-0">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] tracking-[0.16em] text-primary uppercase">Tier {String(index + 1).padStart(2, "0")}</p>
                      <h4 className="mt-1 text-sm text-foreground">{tier.product.name}</h4>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">{formatPrice(tier.product.price)}</span>
                  </div>
                  <LengthSelector
                    idPrefix={`stack-${tier.product.id}`}
                    value={tier.length}
                    onChange={(length) => setLengths((current) => ({ ...current, [tier.product.id]: length }))}
                    compact
                  />
                </div>
              </div>
            ))}
            <button type="button" onClick={() => setStep(1)} className="flex min-h-10 items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase transition-colors hover:text-foreground">
              <ArrowLeft className="size-3.5" aria-hidden="true" /> Edit selected pieces
            </button>
          </div>

          <div className="flex flex-col border-t border-border bg-secondary/45 p-5 sm:p-7 lg:border-t-0 lg:border-l">
            <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">Live layer map</p>
            <div className="relative my-6 min-h-56 overflow-hidden border border-border bg-background">
              <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_50%_25%,var(--primary-glow),transparent_58%)] opacity-40" />
              <svg viewBox="0 0 320 210" className="relative h-52 w-full text-foreground" role="img" aria-label="Visual preview of your selected chain lengths">
                <path d="M130 0 L126 52 Q160 75 194 52 L190 0" fill="none" stroke="currentColor" strokeOpacity="0.16" />
                {tiers.map((tier, index) => {
                  const numericLength = Number(/\d+/.exec(tier.length)?.[0] ?? 38);
                  const depth = 48 + index * 40 + Math.max(0, numericLength - 38) * 0.7;
                  return (
                    <g key={tier.product.id} className={index === tiers.length - 1 ? "text-primary" : "text-foreground"}>
                      <path d={`M ${92 - index * 8} 42 Q 160 ${depth + 62} ${228 + index * 8} 42`} fill="none" stroke="currentColor" strokeWidth={index === 0 ? 5 : 2.5} strokeDasharray={index === 0 ? "2 3" : "none"} />
                      <circle cx="160" cy={depth + 15} r={index === tiers.length - 1 ? 6 : 3} fill="currentColor" />
                    </g>
                  );
                })}
              </svg>
              <div className="absolute right-3 bottom-3 left-3 flex justify-center gap-2">
                {tiers.map((tier) => <img key={tier.product.id} src={tier.product.image} alt="" className="size-9 border border-border object-cover" />)}
              </div>
            </div>
            <div className="space-y-2">
              {tiers.map((tier, index) => (
                <div key={tier.product.id} className="flex items-center justify-between gap-3 font-mono text-[10px] text-muted-foreground">
                  <span>TIER {String(index + 1).padStart(2, "0")}</span>
                  <span className="text-foreground">{tier.length}</span>
                </div>
              ))}
            </div>
            <div className="mt-auto pt-6">
              <div className="mb-5 flex items-end justify-between border-t border-border pt-5">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-primary uppercase">15% stack saving</p>
                  <p className="mt-1 text-xs text-muted-foreground line-through">{formatPrice(stackFullPrice(tiers))}</p>
                </div>
                <p className="font-mono text-2xl text-foreground">{formatPrice(stackPrice(tiers))}</p>
              </div>
              <button
                type="button"
                disabled={!allLengthsValid}
                onClick={() => onAdd(tiers)}
                className="button-chrome flex min-h-12 w-full items-center justify-center gap-2 px-5 font-mono text-[11px] font-bold tracking-[0.12em] uppercase disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Layers3 className="size-4" aria-hidden="true" /> Add my stack · Save 15%
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
