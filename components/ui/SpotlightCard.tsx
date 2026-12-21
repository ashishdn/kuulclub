"use client";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function SpotlightCard({ children, className, highlight }: { children: React.ReactNode; className?: string; highlight?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={onMove}
      className={cn(
        "spotlight relative overflow-hidden rounded-3xl border bg-ink-2/80 p-8 transition-colors duration-500",
        highlight ? "border-brand/35 hover:border-brand/60" : "border-white/[0.08] hover:border-brand/30",
        className,
      )}>
      {children}
    </div>
  );
}
