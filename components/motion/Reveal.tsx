"use client";
import { motion, useReducedMotion } from "motion/react";
import { ease } from "@/lib/motion";

type Tag = "div" | "li" | "span" | "p" | "figure";
type Props = { children: React.ReactNode; className?: string; delay?: number; y?: number; as?: Tag };

/**
 * Fades content up as it enters the screen. Triggers as soon as the element peeks in
 * and stays quick, so nothing feels late when scrolling fast on a laptop.
 */
export function Reveal({ children, className, delay = 0, y = 14, as = "div" }: Props) {
  const reduce = useReducedMotion();
  const M = motion[as] as unknown as typeof motion.div;
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </M>
  );
}
