import { useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GallerySlide } from "@/lib/product-page";

interface ProductGalleryProps {
  slides: GallerySlide[];
  tag?: string;
}

const fitClass = { cover: "object-cover", contain: "object-contain" } as const;

export function ProductGallery({ slides, tag }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const count = slides.length;
  const slide = slides[active] ?? slides[0];
  if (!slide) return null;

  const go = (index: number) => setActive(((index % count) + count) % count);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (count < 2) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(active - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(active + 1);
    }
  }

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Product photos" onKeyDown={handleKeyDown} className="space-y-3">
      <div className="relative aspect-square w-full overflow-hidden border border-border bg-secondary">
        <img key={slide.id} src={slide.src} alt={slide.alt} className={`h-full w-full ${fitClass[slide.fit]}`} />
        {tag && active === 0 && (
          <span className="absolute top-3 left-3 border border-primary/40 bg-background/85 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-primary uppercase backdrop-blur-md">
            {tag}
          </span>
        )}
        {slide.caption && (
          <p className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] border border-foreground/20 bg-background/85 px-3 py-2 font-mono text-[9px] tracking-[0.1em] text-foreground uppercase backdrop-blur-md">
            {slide.caption}
          </p>
        )}
        {count > 1 && (
          <>
            <p aria-live="polite" className="absolute top-3 right-3 border border-foreground/20 bg-background/85 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-foreground backdrop-blur-md">
              {active + 1} / {count}
            </p>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => go(active - 1)}
              className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center border border-foreground/20 bg-background/85 text-foreground backdrop-blur-md transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => go(active + 1)}
              className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center border border-foreground/20 bg-background/85 text-foreground backdrop-blur-md transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="grid grid-cols-4 gap-2 sm:gap-3">
          {slides.map((item, index) => {
            const selected = index === active;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-label={`Show photo ${index + 1} of ${count}`}
                  aria-pressed={selected}
                  onClick={() => go(index)}
                  className={`block aspect-square w-full overflow-hidden border bg-secondary transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    selected ? "border-primary shadow-[0_0_18px_var(--primary-glow)]" : "border-border opacity-70 hover:border-muted-foreground hover:opacity-100"
                  }`}
                >
                  <img src={item.src} alt="" loading="lazy" className={`h-full w-full ${fitClass[item.fit]}`} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
