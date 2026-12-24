import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Plus, X } from "lucide-react";
import { formatPrice, type Product } from "@/lib/products";
import { isValidLength, LengthSelector } from "./LengthSelector";

interface QuickViewProps {
  product: Product;
  onClose: () => void;
  onAdd: (product: Product, length: string) => void;
}

export function QuickView({ product, onClose, onAdd }: QuickViewProps) {
  const [length, setLength] = useState("38cm Choker");

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/85 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 grid max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-border bg-card shadow-2xl outline-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95 md:grid-cols-2">
          <Dialog.Close className="absolute top-3 right-3 z-10 flex size-10 items-center justify-center border border-border bg-background/80 text-foreground backdrop-blur-md transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" aria-label="Close quick view">
            <X className="size-4" aria-hidden="true" />
          </Dialog.Close>
          <div className="aspect-square w-full overflow-hidden border-b border-border bg-secondary md:border-r md:border-b-0">
            <img src={product.image} alt={product.alt} className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center p-5 sm:p-8">
            <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-primary uppercase">{product.tag} · {product.category}</p>
            <Dialog.Title className="max-w-md font-display text-4xl leading-[0.98] text-foreground sm:text-5xl">{product.name}</Dialog.Title>
            <Dialog.Description className="mt-5 text-sm leading-6 text-muted-foreground">{product.description}</Dialog.Description>
            <p className="mt-4 border-y border-border py-3 font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">{product.detail}</p>
            <div className="my-6 flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">Made to order</span>
              <span className="font-mono text-xl text-foreground">{formatPrice(product.price)}</span>
            </div>
            <LengthSelector idPrefix={`quick-${product.id}`} value={length} onChange={setLength} />
            <button
              type="button"
              disabled={!isValidLength(length)}
              onClick={() => {
                onAdd(product, length);
                onClose();
              }}
              className="button-chrome mt-6 flex min-h-12 w-full items-center justify-center gap-2 px-5 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="size-4" aria-hidden="true" />
              Add to bag · {formatPrice(product.price)}
            </button>
            <p className="mt-3 text-center text-[11px] text-muted-foreground">Waterproof, hypoallergenic and ready for every day.</p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
