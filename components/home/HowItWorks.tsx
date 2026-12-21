"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { steps } from "@/lib/home";
import { pad } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Button } from "@/components/ui/Button";
import { Rich } from "@/components/ui/Rich";

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="py-14 md:py-28 lg:py-40">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading title="How It Works" intro="Come on your own or bring a friend. We’ll show you around and help you get started." />
          <Reveal><Button href="/what-to-expect/" variant="ghost">More about what to expect</Button></Reveal>
        </div>

        <div ref={ref} className="relative mt-10 md:mt-20">
          <div className="absolute inset-x-0 top-6 hidden h-px bg-white/10 lg:block" />
          <motion.div style={{ scaleX }} className="absolute inset-x-0 top-6 hidden h-px origin-left bg-linear-to-r from-brand to-brand-2 lg:block" />
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.1} className="relative">
                <span className="relative z-10 grid size-12 place-items-center rounded-full border border-brand/40 bg-ink font-mono text-sm text-brand shadow-[0_0_30px_-5px_rgba(46,168,255,0.6)]">
                  {pad(i + 1)}
                </span>
                <SpotlightCard className="mt-5 lg:mt-8">
                  <h3 className="font-serif text-3xl">{s.title}</h3>
                  <p className="mt-4 leading-relaxed text-mist"><Rich text={s.body} /></p>
                </SpotlightCard>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
