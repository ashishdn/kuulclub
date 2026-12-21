"use client";
import { motion, useReducedMotion } from "motion/react";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { FadeImage } from "@/components/ui/FadeImage";

type Props = { src: string; alt: string; className?: string; sizes?: string; priority?: boolean; delay?: number };

/** Frame fades up as it enters; the photo fades in once loaded and zooms slowly on hover. */
export function RevealImage({ src, alt, className, sizes = "(min-width:1024px) 50vw, 100vw", priority, delay = 0 }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn("img-frame group relative overflow-hidden bg-ink-3 bg-[radial-gradient(120%_80%_at_30%_20%,rgba(46,168,255,0.10),transparent_60%)]", className)}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.7, ease, delay }}
    >
      <FadeImage src={src} alt={alt} fill sizes={sizes} priority={priority}
        className="object-cover group-hover:scale-[1.04]" />
    </motion.div>
  );
}
