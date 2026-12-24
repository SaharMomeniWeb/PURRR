import * as Dialog from "@radix-ui/react-dialog";
import { CreditCard, LockKeyhole, Smartphone, X } from "lucide-react";
import { cartSubtotal, shippingProgress, type CartItem } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

interface CheckoutPreviewProps {
  items: CartItem[];
  giftNote: string;
  onClose: () => void;
}

export function CheckoutPreview({ items, giftNote, onClose }: CheckoutPreviewProps) {
  const subtotal = cartSubtotal(items);
  const shipping = shippingProgress(subtotal);

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-background/85 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-[60] max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-border bg-card p-5 shadow-2xl outline-hidden data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95 sm:p-8">
          <Dialog.Close className="absolute top-4 right-4 flex size-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:text-foreground" aria-label="Close checkout preview">
            <X className="size-4" aria-hidden="true" />
          </Dialog.Close>
          <div className="mb-7 pr-10">
            <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">Checkout preview</p>
            <Dialog.Title className="mt-3 font-display text-4xl text-foreground">Almost yours.</Dialog.Title>
            <Dialog.Description className="mt-3 text-sm leading-6 text-muted-foreground">Review your pieces and lengths. No payment will be taken in this preview.</Dialog.Description>
          </div>

          <div className="mb-5 flex items-center gap-2 border border-primary/30 bg-primary/5 px-3 py-3 font-mono text-[10px] tracking-[0.08em] text-primary uppercase">
            <LockKeyhole className="size-4 shrink-0" aria-hidden="true" /> Ready for Stripe & Apple Pay
          </div>

          <div className="max-h-48 space-y-3 overflow-y-auto border-y border-border py-4">
            {items.map((item) => (
              <div key={item.key} className="grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-3">
                <img src={item.image} alt="" className="aspect-square size-11 object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-xs text-foreground">{item.name} × {item.quantity}</p>
                  <p className="mt-1 truncate font-mono text-[9px] text-muted-foreground">{item.lengths.join(" · ")}</p>
                </div>
                <p className="font-mono text-xs text-foreground">{formatPrice(item.unitPrice * item.quantity)}</p>
              </div>
            ))}
          </div>

          {giftNote && <p className="mt-4 border-l-2 border-primary pl-3 text-xs leading-5 text-muted-foreground">Gift pouch note: “{giftNote}”</p>}

          <div className="space-y-3 py-5 font-mono text-xs">
            <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span className="text-foreground">{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between text-muted-foreground"><span>Worldwide tracked shipping</span><span className="text-foreground">{shipping.unlocked ? "FREE" : "Calculated next"}</span></div>
            <div className="flex justify-between border-t border-border pt-4 text-sm text-foreground"><span>Total before shipping</span><span>{formatPrice(subtotal)}</span></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button type="button" disabled className="flex min-h-11 items-center justify-center gap-2 border border-border bg-secondary font-mono text-[10px] text-muted-foreground uppercase opacity-55"><CreditCard className="size-4" aria-hidden="true" /> Stripe</button>
            <button type="button" disabled className="flex min-h-11 items-center justify-center gap-2 border border-border bg-secondary font-mono text-[10px] text-muted-foreground uppercase opacity-55"><Smartphone className="size-4" aria-hidden="true" /> Apple Pay</button>
          </div>
          <p className="mt-4 text-center text-[11px] leading-5 text-muted-foreground">Payments are not connected yet. Your bag will stay here while you browse.</p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
