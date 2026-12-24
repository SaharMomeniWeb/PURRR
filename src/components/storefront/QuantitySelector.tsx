import { Minus, Plus } from "lucide-react";
import { clampQuantity, MAX_QUANTITY, MIN_QUANTITY } from "@/lib/product-page";

interface QuantitySelectorProps {
  idPrefix: string;
  value: number;
  onChange: (quantity: number) => void;
}

export function QuantitySelector({ idPrefix, value, onChange }: QuantitySelectorProps) {
  const labelId = `${idPrefix}-quantity-label`;

  return (
    <div role="group" aria-labelledby={labelId} className="min-w-0">
      <p id={labelId} className="mb-2.5 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">Quantity</p>
      <div className="inline-flex items-center border border-border bg-secondary/60">
        <button
          type="button"
          aria-label="Decrease quantity"
          disabled={value <= MIN_QUANTITY}
          onClick={() => onChange(clampQuantity(value - 1))}
          className="flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <output aria-live="polite" className="w-12 text-center font-mono text-sm text-foreground">{value}</output>
        <button
          type="button"
          aria-label="Increase quantity"
          disabled={value >= MAX_QUANTITY}
          onClick={() => onChange(clampQuantity(value + 1))}
          className="flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </div>
      {value >= MAX_QUANTITY && <p className="mt-2 text-[11px] text-muted-foreground">Up to {MAX_QUANTITY} per order line.</p>}
    </div>
  );
}
