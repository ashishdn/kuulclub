"use client";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { site } from "@/lib/site";
import { ease } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { Close } from "@/components/ui/Icons";

export function StickyCta() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 900));

  return (
    <AnimatePresence>
      {show && !closed && (
        <motion.div
          initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.6, ease }}
          className="fixed inset-x-3 bottom-3 z-40 md:inset-x-auto md:bottom-6 md:left-1/2 md:-translate-x-1/2"
        >
          <div className="glass flex items-center gap-3 rounded-full bg-ink/95 py-2 pl-5 pr-2 md:gap-4 md:bg-ink/70 md:pl-6 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]">
            <p className="min-w-0 flex-1 text-sm leading-tight">
              <strong className="block text-ice md:inline">$20 first visit</strong>
              <span className="text-mist md:ml-2">Code TRYKUUL<span className="hidden sm:inline"> · New local guests</span></span>
            </p>
            <div className="hidden sm:block"><Button href={site.bookingUrl} arrow={false}>Book $20 First Visit</Button></div>
            <div className="sm:hidden"><Button href={site.bookingUrl}>Book</Button></div>
            <button type="button" onClick={() => setClosed(true)} aria-label="Dismiss"
              className="grid size-9 shrink-0 place-items-center rounded-full text-mist transition-colors hover:text-ice">
              <Close className="size-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
