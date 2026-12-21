"use client";
import { useEffect } from "react";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { ease, easeInOut } from "@/lib/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const lenis = useLenis();
  useEffect(() => { lenis?.scrollTo(0, { immediate: true }); }, [lenis]);

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[90] origin-top bg-ink-3"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.8, ease: easeInOut, delay: 0.05 }}
      >
        <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-brand to-transparent" />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.3 }}>
        {children}
      </motion.div>
    </>
  );
}
