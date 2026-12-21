import { cn } from "@/lib/utils";
import { FadeImage } from "@/components/ui/FadeImage";
import { BrandGlow } from "@/components/ui/BrandGlow";

type Item = { src?: string; alt?: string };

/**
 * Every photo is mounted (and loaded) up front, stacked in one frame; switching
 * `active` only crossfades opacity, so hovering through a list never shows a
 * blank frame or a late "pop". Put `group` on an ancestor for the hover zoom.
 */
export function CrossfadeImage({ items, active, sizes }: { items: Item[]; active: number; sizes: string }) {
  return (
    <>
      {items.map((it, i) => (
        <div key={i} aria-hidden={i !== active}
          className={cn("absolute inset-0 transition-[opacity,scale] duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)]",
            // The outgoing photo waits underneath until the new one has faded in on top,
            // so the frame is never half-empty mid-swap.
            i === active ? "z-[1] scale-100 opacity-100 delay-0" : "scale-[1.04] opacity-0 delay-[900ms]")}>
          {it.src
            ? <FadeImage src={it.src} alt={i === active ? it.alt ?? "" : ""} fill sizes={sizes}
                className="object-cover group-hover:scale-[1.04]" />
            : <BrandGlow />}
        </div>
      ))}
    </>
  );
}
