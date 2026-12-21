"use client";
import { FadeImage as Image } from "@/components/ui/FadeImage";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { reviewSummary } from "@/lib/home";
import { ease } from "@/lib/motion";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { Check, Stars } from "@/components/ui/Icons";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden">
      <motion.div style={{ scale, y }} className="absolute inset-0 will-change-transform">
        <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }}>
          <Image src={img.hero} alt="Two guests cold plunging under blue lighting at Kuul Recovery Club" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/55 to-ink/30" />
      <div className="absolute inset-x-0 top-0 h-56 bg-linear-to-b from-ink/80 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_15%_100%,rgba(11,95,255,0.35),transparent_70%)]" />

      <motion.div style={{ opacity }} className="shell relative z-10 pb-12 pt-32 md:pb-24 md:pt-40">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Reveal delay={0.2}>
              <span className="eyebrow">
                <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-brand" /></span>
                South Jordan, Utah
              </span>
            </Reveal>
            <SplitText as="h1" text="Recover Fast. Feel Better. Perform Stronger." accent={["Better."]}
              className="mt-6 font-serif text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.02em]" delay={0.35} />
            <Reveal delay={0.9}>
              <p className="mt-8 max-w-xl text-lg text-ice/75 md:text-xl">
                Sauna, cold plunge, red light, and more. Choose from 20+ recovery tools in one visit, at your own pace.
              </p>
            </Reveal>
            <Reveal delay={1}>
              <ul className="mt-6 flex flex-wrap gap-3">
                {["All services included", "No time limits"].map((t) => (
                  <li key={t} className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm">
                    <Check className="size-4 text-brand" />{t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={1.1} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href={site.bookingUrl} size="lg">Book Your $20 First Visit</Button>
              <p className="max-w-xs text-sm text-mist">
                New local guests use code <strong className="text-ice">TRYKUUL</strong> at checkout. Regularly $40.
              </p>
            </Reveal>
          </div>

          <Reveal delay={1.25} className="hidden lg:col-span-4 lg:flex lg:justify-end">
            <a href={reviewSummary.writeUrl} target="_blank" rel="noopener noreferrer"
              className="glass group w-72 rounded-3xl p-6 transition-colors duration-500 hover:border-brand/40">
              <Stars />
              <p className="mt-4 font-serif text-5xl leading-none">{reviewSummary.count}</p>
              <p className="mt-2 text-sm text-mist">Google reviews</p>
            </a>
          </Reveal>
        </div>
      </motion.div>

      <div aria-hidden className="absolute bottom-6 left-1/2 hidden h-12 w-px overflow-hidden bg-white/15 md:block">
        <span className="absolute inset-x-0 top-0 h-1/2 bg-brand animate-[scrollcue_2s_ease-in-out_infinite]" />
      </div>
    </section>
  );
}
