"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { manifesto, manifestoPoints } from "@/lib/home";
import { site } from "@/lib/site";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.35, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export function Manifesto() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = manifesto.split(" ");

  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] py-14 md:py-32 lg:py-44">
      <div aria-hidden className="pointer-events-none absolute -right-60 top-0 size-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(11,95,255,0.32),transparent)]" />
      <div className="shell relative">
        <h2 ref={ref} className="max-w-[1200px] font-serif text-[clamp(2rem,4.6vw,4.4rem)] leading-[1.08] tracking-[-0.01em]">
          {words.map((w, i) => {
            const s = i / words.length;
            return <Word key={i} progress={scrollYProgress} range={[s, s + 1 / words.length]}>{w}</Word>;
          })}
        </h2>

        <div className="mt-10 grid gap-10 md:mt-16 lg:grid-cols-12 lg:items-end">
          <ul className="space-y-4 lg:col-span-6">
            {manifestoPoints.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 0.08} className="flex gap-4 border-b border-white/[0.08] pb-4 text-lg text-ice/85">
                <Check className="mt-1 size-5 shrink-0 text-brand" />{p}
              </Reveal>
            ))}
          </ul>
          <Reveal className="flex flex-col items-start gap-5 lg:col-span-6 lg:items-end">
            <div className="flex flex-wrap gap-4 lg:justify-end">
              <Button href={site.bookingUrl} size="lg">Book Your $20 First Visit</Button>
              <Button href="/pricing/" variant="ghost" size="lg">Explore Memberships</Button>
            </div>
            <p className="text-sm text-mist">New local guests · Code <strong className="text-ice">TRYKUUL</strong></p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
