"use client";
import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = { text: string; as?: "h1" | "h2" | "h3" | "p"; className?: string; delay?: number; accent?: string[] };

export function SplitText({ text, as: Tag = "h2", className, delay = 0, accent = [] }: Props) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-top">
            <motion.span
              className={cn("inline-block will-change-transform", accent.includes(w) && "italic text-gradient pr-[0.06em]")}
              initial={reduce ? false : { y: "110%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -40px 0px" }}
              transition={{ duration: 0.7, ease, delay: delay + Math.min(i * 0.03, 0.3) }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
