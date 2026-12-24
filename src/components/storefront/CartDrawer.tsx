import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, Gift, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { cartSubtotal, shippingProgress, type CartItem } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  giftNoteEnabled: boolean;
  giftNote: string;
  onOpenChange: (open: boolean) => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onGiftNoteEnabledChange: (enabled: boolean) => void;
  onGiftNoteChange: (note: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  giftNoteEnabled,
  giftNote,
  onOpenChange,
  onUpdateQuantity,
  onRemove,
  onGiftNoteEnabledChange,
  onGiftNoteChange,
  onCheckout,
}: CartDrawerProps) {
  const subtotal = cartSubtotal(items);
  const shipping = shippingProgress(subtotal);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-card shadow-2xl outline-hidden data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right">
          <div className="flex items-center justify-between border-b border-border px-5 py-5 sm:px-6">
            <div>
              <p className="font-mono text-[9px] tracking-[0.18em] text-primary uppercase">Your selection</p>
              <Dialog.Title className="mt-1 font-display text-3xl text-foreground">Shopping bag</Dialog.Title>
              <Dialog.Description className="sr-only">Review your jewelry, lengths and quantities.</Dialog.Description>
            </div>
            <Dialog.Close className="flex size-10 items-center justify-center border border-border text-muted-foreground transition-colors hover:text-foreground" aria-label="Close shopping bag">
              <X className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </div>

          {items.length > 0 && (
            <div className="border-b border-border bg-secondary/45 px-5 py-4 sm:px-6">
              <div className="mb-2 flex items-center justify-between gap-3 font-mono text-[9px] tracking-[0.08em] uppercase">
                <span className={shipping.unlocked ? "text-primary" : "text-muted-foreground"}>{shipping.unlocked ? "Free tracked shipping unlocked" : `${formatPrice(shipping.remaining)} to free tracked shipping`}</span>
                <span className="shrink-0 text-foreground">{Math.round(shipping.percentage)}%</span>
              </div>
              <div className="h-1 overflow-hidden bg-border" role="progressbar" aria-label="Free shipping progress" aria-valuemin={0} aria-valuemax={65} aria-valuenow={Math.min(65, subtotal)}>
                <div className="h-full bg-primary transition-[width] duration-500" style={{ width: `${shipping.percentage}%` }} />
              </div>
            </div>
          )}

          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
            {items.length === 0 ? (
              <div className="flex h-full min-h-72 flex-col items-center justify-center text-center">
                <span className="mb-5 flex size-16 items-center justify-center border border-border bg-secondary text-muted-foreground"><ShoppingBag className="size-6" aria-hidden="true" /></span>
                <h3 className="font-display text-3xl text-foreground">Beautifully empty.</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">Choose a piece, find your length and start a little heavy-metal chaos.</p>
                <Dialog.Close className="mt-6 min-h-11 border border-border px-5 font-mono text-[10px] tracking-[0.12em] text-foreground uppercase transition-colors hover:border-primary hover:text-primary">Explore the drop</Dialog.Close>
              </div>
            ) : (
              <div className="space-y-5">
                {items.map((item) => (
                  <article key={item.key} className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-border pb-5">
                    <img src={item.image} alt="" className="aspect-square size-[88px] w-full border border-border object-cover" />
                    <div className="min-w-0">
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                        <div className="min-w-0">
                          {item.isStack && <p className="mb-1 font-mono text-[9px] tracking-[0.14em] text-primary uppercase">15% off custom stack</p>}
                          <h3 className="text-sm leading-5 text-foreground">{item.name}</h3>
                        </div>
                        <button type="button" onClick={() => onRemove(item.key)} className="flex size-8 items-start justify-end text-muted-foreground transition-colors hover:text-primary" aria-label={`Remove ${item.name}`}><Trash2 className="size-3.5" aria-hidden="true" /></button>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {item.lengths.map((length) => <span key={length} className="border border-border bg-secondary px-2 py-1 font-mono text-[9px] text-muted-foreground">{length}</span>)}
                      </div>
                      <div className="mt-3 flex items-end justify-between gap-3">
                        <div className="flex items-center border border-border">
                          <button type="button" onClick={() => onUpdateQuantity(item.key, -1)} className="flex size-8 items-center justify-center text-muted-foreground hover:text-foreground" aria-label={`Decrease ${item.name} quantity`}><Minus className="size-3" aria-hidden="true" /></button>
                          <span className="w-7 text-center font-mono text-[11px] text-foreground">{item.quantity}</span>
                          <button type="button" onClick={() => onUpdateQuantity(item.key, 1)} className="flex size-8 items-center justify-center text-muted-foreground hover:text-foreground" aria-label={`Increase ${item.name} quantity`}><Plus className="size-3" aria-hidden="true" /></button>
                        </div>
                        <div className="text-right">
                          {item.originalUnitPrice !== undefined && <p className="font-mono text-[9px] text-muted-foreground line-through">{formatPrice(item.originalUnitPrice * item.quantity)}</p>}
                          <p className="font-mono text-xs text-foreground">{formatPrice(item.unitPrice * item.quantity)}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}

                <div className="border border-border bg-secondary/35 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Gift className="size-4 shrink-0 text-primary" aria-hidden="true" />
                      <div><p className="text-xs text-foreground">Complimentary gift pouch note</p><p className="mt-1 text-[10px] text-muted-foreground">A little message, on us.</p></div>
                    </div>
                    <button type="button" role="switch" aria-checked={giftNoteEnabled} aria-label="Add a complimentary gift pouch note" onClick={() => onGiftNoteEnabledChange(!giftNoteEnabled)} className={`relative h-6 w-11 shrink-0 border transition-colors ${giftNoteEnabled ? "border-primary bg-primary" : "border-border bg-background"}`}>
                      <span className={`absolute top-[3px] size-4 transition-transform ${giftNoteEnabled ? "translate-x-[22px] bg-primary-foreground" : "translate-x-[3px] bg-muted-foreground"}`} />
                    </button>
                  </div>
                  {giftNoteEnabled && <textarea value={giftNote} onChange={(event) => onGiftNoteChange(event.target.value.slice(0, 140))} aria-label="Gift pouch note" placeholder="Write something sweet or unhinged…" className="mt-4 min-h-20 w-full resize-none border border-border bg-background p-3 text-xs leading-5 text-foreground outline-hidden placeholder:text-muted-foreground focus:border-primary" />}
                </div>
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-border bg-card p-5 sm:p-6">
              <div className="mb-4 flex items-end justify-between">
                <div><p className="font-mono text-[9px] tracking-[0.14em] text-muted-foreground uppercase">Subtotal</p><p className="mt-1 text-[11px] text-muted-foreground">{shipping.unlocked ? "Worldwide tracked shipping is on us." : "Shipping calculated at checkout."}</p></div>
                <p className="font-mono text-xl text-foreground">{formatPrice(subtotal)}</p>
              </div>
              <button type="button" onClick={onCheckout} className="button-chrome flex min-h-12 w-full items-center justify-center gap-2 px-5 font-mono text-[11px] font-bold tracking-[0.12em] uppercase">Preview checkout <ArrowRight className="size-4" aria-hidden="true" /></button>
              <p className="mt-3 text-center font-mono text-[9px] tracking-[0.1em] text-muted-foreground uppercase">316L steel · Handmade to order · Worldwide</p>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
