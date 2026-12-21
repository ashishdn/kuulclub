"use client";
import { FadeImage as Image } from "@/components/ui/FadeImage";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { experiences } from "@/lib/home";
import { cn, pad } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CrossfadeImage } from "@/components/ui/CrossfadeImage";
import { ArrowRight } from "@/components/ui/Icons";

export function Experience() {
  const [active, setActive] = useState(0);
  const current = experiences[active];

  return (
    <section className="relative py-14 md:py-28 lg:py-40">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading className="lg:col-span-7" title="What You’ll Experience" accent={["Experience"]} />
          <Reveal className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-mist">
              Kuul brings together South Jordan’s most comprehensive collection of modern recovery tools. With 20+ ways to restore and rebuild in one visit, we’re committed to delivering the highest value in recovery.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-8 md:mt-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <ol className="border-t border-white/[0.08] lg:col-span-7">
            {experiences.map((e, i) => {
              const on = active === i;
              return (
                <motion.li key={e.href} onViewportEnter={() => setActive(i)} viewport={{ margin: "-45% 0px -45% 0px" }}
                  onMouseEnter={() => setActive(i)} className="border-b border-white/[0.08]">
                  <Link href={e.href} className="group block py-6 md:py-10">
                    <div className="flex items-center gap-5 md:gap-7">
                      <span className={cn("w-6 font-mono text-xs tabular-nums transition-colors duration-500", on ? "text-brand" : "text-mist/60")}>{pad(i + 1)}</span>
                      <h3 className={cn("flex-1 font-serif text-3xl leading-[1.05] tracking-tight transition-colors duration-500 md:text-5xl",
                        on ? "text-ice" : "text-ice/70")}>{e.title}</h3>
                      <span className={cn("grid size-12 shrink-0 place-items-center rounded-full border transition-all duration-500",
                        on ? "rotate-0 border-brand bg-brand text-ink" : "-rotate-45 border-white/15 text-ice/50")}>
                        <ArrowRight className="size-4" />
                      </span>
                    </div>
                    <p className={cn("max-w-xl pl-11 pt-5 leading-relaxed text-mist transition-opacity duration-700 md:pl-[3.25rem]", on ? "opacity-100" : "opacity-80")}>
                      {e.body}
                    </p>
                    {e.image && (
                      <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl lg:hidden">
                        <Image src={e.image} alt="" fill sizes="100vw" className="object-cover" />
                      </div>
                    )}
                  </Link>
                </motion.li>
              );
            })}
          </ol>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="img-frame group relative h-[min(64vh,580px)] overflow-hidden rounded-[2rem] border border-white/[0.08] bg-ink-2">
                <CrossfadeImage items={experiences.map((e) => ({ src: e.image }))} active={active} sizes="40vw" />
                <div className="absolute inset-0 z-[2] bg-linear-to-t from-ink/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 z-[3] flex items-end justify-between gap-6 p-7">
                  <span className="font-serif text-2xl leading-tight">{current.title}</span>
                  <span className="shrink-0 font-mono text-xs text-mist">{pad(active + 1)} / {pad(experiences.length)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
