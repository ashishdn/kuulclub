"use client";
import { CrossfadeImage } from "@/components/ui/CrossfadeImage";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { goals } from "@/lib/home";
import { site } from "@/lib/site";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function Goals() {
  const items = goals.filter((g) => g.title);
  const [i, setI] = useState(0);
  const g = items[i];

  return (
    <section className="relative overflow-hidden bg-ink-2/50 py-14 md:py-28 lg:py-40">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 size-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(11,95,255,0.24),transparent)]" />
      <div className="shell relative">
        <SectionHeading align="center" title="What Brings You In?"
          intro="Choose what you want out of your visit, and we’ll help you build a recovery protocol around it." />

        <Reveal className="mt-8 flex justify-center md:mt-12">
          <div role="tablist" className="glass inline-flex flex-wrap justify-center gap-1 rounded-full p-1.5">
            {items.map((t, idx) => (
              <button key={t.label} role="tab" type="button" aria-selected={idx === i} onClick={() => setI(idx)}
                className={cn("relative rounded-full px-5 py-2.5 text-sm transition-colors duration-300 md:text-[15px]",
                  idx === i ? "text-ink" : "text-ice/70 hover:text-ice")}>
                {idx === i && (
                  <motion.span layoutId="goal-pill" className="absolute inset-0 rounded-full bg-brand"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid items-center gap-8 md:mt-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="img-frame group relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/[0.08] bg-ink-3 lg:aspect-auto lg:h-[min(60vh,500px)]">
              <CrossfadeImage items={items.map((x) => ({ src: x.image, alt: x.alt }))} active={i} sizes="(min-width:1024px) 50vw, 100vw" />
            </div>
          </Reveal>
          <AnimatePresence mode="wait">
            <motion.div key={g.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5, ease }}>
              <span className="eyebrow">{g.eyebrow}</span>
              <h3 className="mt-5 font-serif text-4xl leading-[1.02] md:text-6xl">{g.title}</h3>
              <p className="mt-6 text-lg leading-relaxed text-mist">{g.body}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button href={g.link.href} variant="ghost">{g.link.label}</Button>
                <Button href={site.bookingUrl}>Book Your $20 First Visit</Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
