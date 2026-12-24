import { useState } from "react";
import { chainLengths } from "@/lib/products";

interface LengthSelectorProps {
  idPrefix: string;
  value: string;
  onChange: (length: string) => void;
  compact?: boolean;
}

export function isValidLength(value: string) {
  if (!value.startsWith("Custom")) return true;
  const match = /^Custom (\d{2})cm$/.exec(value);
  if (!match) return false;
  const length = Number(match[1]);
  return length >= 20 && length <= 80;
}

export function LengthSelector({ idPrefix, value, onChange, compact = false }: LengthSelectorProps) {
  const [customValue, setCustomValue] = useState("");
  const customSelected = value.startsWith("Custom");

  function updateCustom(nextValue: string) {
    const digits = nextValue.replace(/\D/g, "").slice(0, 2);
    setCustomValue(digits);
    onChange(digits ? `Custom ${digits}cm` : "Custom");
  }

  return (
    <fieldset className="min-w-0">
      <legend className="mb-2.5 flex w-full items-center justify-between font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
        <span>Chain length</span>
        <span className="normal-case tracking-normal">Made to fit you</span>
      </legend>
      <div className={`flex flex-wrap ${compact ? "gap-1.5" : "gap-2"}`}>
        {chainLengths.map((length) => {
          const selected = value === length;
          return (
            <button
              key={length}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(length)}
              className={`min-h-8 border px-2.5 font-mono text-[10px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                selected
                  ? "border-primary bg-primary text-primary-foreground shadow-[0_0_18px_var(--primary-glow)]"
                  : "border-border bg-secondary/60 text-muted-foreground hover:border-muted-foreground hover:text-foreground"
              }`}
            >
              {length}
            </button>
          );
        })}
        <label
          htmlFor={`${idPrefix}-custom-length`}
          className={`flex min-h-8 items-center border px-2.5 transition-colors focus-within:border-primary ${
            customSelected ? "border-primary bg-primary/10 text-foreground" : "border-border bg-secondary/60 text-muted-foreground"
          }`}
        >
          <input
            id={`${idPrefix}-custom-length`}
            type="text"
            inputMode="numeric"
            aria-label="Custom chain length in centimeters"
            placeholder="Custom"
            value={customValue}
            onFocus={() => onChange(customValue ? `Custom ${customValue}cm` : "Custom")}
            onChange={(event) => updateCustom(event.target.value)}
            className="w-[76px] min-w-0 bg-transparent font-mono text-[10px] outline-hidden placeholder:text-muted-foreground"
          />
          <span aria-hidden="true" className="font-mono text-[10px]">cm</span>
        </label>
      </div>
      {customSelected && !isValidLength(value) && (
        <p className="mt-2 text-[11px] text-primary">Enter a custom length from 20–80 cm.</p>
      )}
    </fieldset>
  );
}
