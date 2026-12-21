"use client";
import { FadeImage as Image } from "@/components/ui/FadeImage";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { posts, topics, type Topic } from "@/lib/blog";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { BrandGlow } from "@/components/ui/BrandGlow";
import { SmartLink } from "@/components/ui/SmartLink";
import { ArrowRight } from "@/components/ui/Icons";

export function BlogGrid() {
  const [topic, setTopic] = useState<Topic | "All">("All");
  const list = topic === "All" ? posts : posts.filter((p) => p.topic === topic);
  const filters: (Topic | "All")[] = ["All", ...topics.filter((t) => posts.some((p) => p.topic === t))];

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by topic">
        {filters.map((t) => (
          <button key={t} type="button" onClick={() => setTopic(t)} aria-pressed={topic === t}
            className={cn("rounded-full border px-4 py-2 text-sm transition-colors duration-300",
              topic === t ? "border-brand bg-brand text-ink" : "border-white/15 text-ice/75 hover:border-brand/50 hover:text-ice")}>
            {t}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-8 grid gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li key={p.href} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5, ease }}>
              <SmartLink href={p.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-2/80 transition-colors duration-500 hover:border-brand/40">
                <div className="img-frame relative aspect-[16/10] overflow-hidden bg-ink-3">
                  {p.image
                    ? <Image src={p.image} alt={p.alt ?? ""} fill sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                        className="object-cover group-hover:scale-[1.04]" />
                    : <BrandGlow />}
                  <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-xs text-ice">{p.topic}</span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h2 className="font-serif text-2xl leading-tight">{p.title}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-mist">{p.excerpt}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm text-brand-2">
                    Read article <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </SmartLink>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
