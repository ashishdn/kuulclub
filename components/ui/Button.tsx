import { SmartLink } from "./SmartLink";
import { ArrowRight } from "./Icons";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "light";
type Props = {
  href: string; children: React.ReactNode; variant?: Variant;
  size?: "md" | "lg"; arrow?: boolean; block?: boolean; className?: string;
};

/*
 * Hover: the button stays still. A soft fill sweeps in from the left,
 * the label color shifts, and the arrow slides out and back in.
 */
const variants: Record<Variant, { base: string; fill: string; text: string; arrow: string }> = {
  primary: {
    base: "bg-brand text-ink shadow-[0_8px_30px_-12px_rgba(46,168,255,0.7)] hover:shadow-[0_14px_44px_-12px_rgba(46,168,255,0.9)]",
    fill: "bg-brand-2",
    text: "",
    arrow: "bg-ink text-brand",
  },
  ghost: {
    base: "border border-white/20 bg-white/[0.03] text-ice hover:border-ice",
    fill: "bg-ice",
    text: "group-hover/btn:text-ink",
    arrow: "bg-white/10 text-ice group-hover/btn:bg-ink group-hover/btn:text-ice",
  },
  light: {
    base: "bg-ice text-ink",
    fill: "bg-brand-2",
    text: "",
    arrow: "bg-ink text-ice",
  },
};

export function Button({ href, children, variant = "primary", size = "md", arrow = true, block, className }: Props) {
  const v = variants[variant];
  return (
    <div className={cn(block ? "flex w-full" : "inline-flex", className)}>
      <SmartLink
        href={href}
        className={cn(
          "group/btn relative isolate inline-flex items-center gap-3 overflow-hidden rounded-full font-medium tracking-tight",
          "transition-[box-shadow,border-color] duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand",
          size === "lg" ? "h-14 pl-7 text-base" : "h-12 pl-6 text-[15px]",
          arrow ? "pr-1.5" : "pr-6",
          block && "w-full justify-between",
          v.base,
        )}
      >
        <span aria-hidden className={cn(
          "absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:scale-x-100",
          v.fill,
        )} />
        <span className={cn("whitespace-nowrap transition-colors duration-300", v.text)}>{children}</span>
        {arrow && (
          <span className={cn(
            "relative grid shrink-0 place-items-center overflow-hidden rounded-full transition-colors duration-300",
            size === "lg" ? "size-11" : "size-9", v.arrow,
          )}>
            <ArrowRight className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-[180%]" />
            <ArrowRight className="absolute size-4 -translate-x-[180%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0" />
          </span>
        )}
      </SmartLink>
    </div>
  );
}
