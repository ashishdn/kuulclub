"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Rich } from "./Rich";
import { ease } from "@/lib/motion";

export function Accordion({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q}>
            <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left">
              <span className={`text-lg transition-colors md:text-xl ${isOpen ? "text-ice" : "text-ice/80 group-hover:text-ice"}`}>{it.q}</span>
              <span className={`relative grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${isOpen ? "border-brand bg-brand text-ink" : "border-white/15 text-ice group-hover:border-brand/50"}`}>
                <span className="absolute h-px w-3.5 bg-current" />
                <motion.span animate={{ rotate: isOpen ? 0 : 90 }} transition={{ duration: 0.4, ease }} className="absolute h-px w-3.5 bg-current" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <div className="space-y-4 pb-7 pr-4 leading-relaxed text-mist md:pr-16">
                    {it.a.split("\n\n").map((p, j) => <p key={j}><Rich text={p} /></p>)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
