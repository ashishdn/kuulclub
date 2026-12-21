"use client";
import { FadeImage as Image } from "@/components/ui/FadeImage";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { benefits, mainNav, services, site } from "@/lib/site";
import { img } from "@/lib/images";
import { ease, easeInOut } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { CrossfadeImage } from "@/components/ui/CrossfadeImage";
import { ArrowRight, ChevronDown } from "@/components/ui/Icons";

const navCls = (on: boolean) =>
  cn("relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-300",
    on ? "text-ice" : "text-ice/80 hover:text-ice");

/** Soft pill that glides between nav items on hover (rests on the current page). */
function NavPill({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <motion.span layoutId="nav-pill" aria-hidden
      className="absolute inset-0 -z-10 rounded-full bg-white/[0.09] ring-1 ring-inset ring-white/10"
      transition={{ type: "spring", stiffness: 380, damping: 34 }} />
  );
}

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const [preview, setPreview] = useState(0);
  const [hovered, setHovered] = useState<string | null>(null);

  // Header is always visible (sticky); it only turns solid once the page scrolls.
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));

  useEffect(() => { setMega(false); setOpen(false); }, [pathname]);
  useEffect(() => { if (open) lenis?.stop(); else lenis?.start(); }, [open, lenis]);

  const solid = scrolled || mega || open;
  const active = services[preview];
  const current = mainNav.find((l) => pathname.startsWith(l.href.replace(/\/$/, "")))?.href ?? null;
  const pillOn = hovered ?? (mega ? "services" : current);

  return (
    <>
      <header
        onMouseLeave={() => setMega(false)}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className={cn("relative border-b transition-[background-color,border-color,box-shadow] duration-500",
          solid ? "border-white/[0.07] bg-ink/90 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.8)] backdrop-blur-md" : "border-transparent bg-transparent")}>
          <div aria-hidden className={cn(
            "pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-ink/90 via-ink/55 to-transparent transition-opacity duration-500",
            solid ? "opacity-0" : "opacity-100")} />
          <div className="shell flex h-20 items-center justify-between gap-8">
            <Link href="/" aria-label="Kuul Club home" className="shrink-0">
              {/* Logo dark hole className e "brightness-0 invert" add korun */}
              <Image src={img.logo} alt="Kuul Club" width={160} height={56} priority className="h-10 w-auto" />
            </Link>

            <nav aria-label="Main" onMouseLeave={() => setHovered(null)}
              className="relative isolate hidden items-center gap-0.5 rounded-full border border-white/10 bg-ink/60 p-1.5 lg:flex">
              <button type="button" onMouseEnter={() => { setMega(true); setHovered("services"); }} onClick={() => setMega((v) => !v)}
                aria-expanded={mega} className={navCls(mega)}>
                <NavPill show={pillOn === "services"} />
                Services <ChevronDown className={cn("size-3.5 transition-transform duration-300", mega && "rotate-180")} />
              </button>
              {mainNav.map((l) => (
                <Link key={l.href} href={l.href} onMouseEnter={() => { setMega(false); setHovered(l.href); }}
                  aria-current={current === l.href ? "page" : undefined} className={navCls(current === l.href)}>
                  <NavPill show={pillOn === l.href} />
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden sm:block"><Button href={site.bookingUrl}>Book A Session</Button></div>
              <button type="button" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open} className="relative grid size-12 place-items-center rounded-full border border-white/15 lg:hidden">
                <span className={cn("absolute h-px w-5 bg-ice transition-transform duration-500", open ? "rotate-45" : "-translate-y-1")} />
                <span className={cn("absolute h-px w-5 bg-ice transition-transform duration-500", open ? "-rotate-45" : "translate-y-1")} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mega && (
              <motion.div
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease }}
                className="absolute inset-x-0 top-full hidden border-b border-white/[0.06] bg-ink/95 backdrop-blur-md lg:block"
              >
                <div className="shell grid grid-cols-12 gap-10 py-10">
                  <div className="col-span-5">
                    <p className="eyebrow">Services</p>
                    <ul className="mt-6 grid grid-cols-2 gap-x-8">
                      {services.map((s, i) => (
                        <li key={s.href}>
                          <Link href={s.href} onMouseEnter={() => setPreview(i)}
                            className="group flex items-center justify-between border-b border-white/[0.06] py-3.5 text-[17px] text-ice/75 transition-colors hover:text-ice">
                            {s.label}
                            <ArrowRight className="size-4 -translate-x-2 text-brand opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-span-3">
                    <p className="eyebrow">Benefits</p>
                    <ul className="mt-6">
                      {benefits.map((b) => (
                        <li key={b.href}>
                          <Link href={b.href} className="group flex items-center justify-between border-b border-white/[0.06] py-3.5 text-[17px] text-ice/75 transition-colors hover:text-ice">
                            {b.label}
                            <ArrowRight className="size-4 -translate-x-2 text-brand opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-span-4">
                    <Link href={active.href} className="img-frame group relative block aspect-[4/3] overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-3">
                      <CrossfadeImage items={services.map((s) => ({ src: s.image }))} active={preview} sizes="420px" />
                      <div className="absolute inset-0 z-[2] bg-linear-to-t from-ink/90 via-ink/10 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 z-[3] flex items-center justify-between p-6">
                        <span className="font-serif text-3xl">{active.label}</span>
                        <span className="grid size-10 place-items-center rounded-full bg-brand text-ink transition-transform duration-500 group-hover:-rotate-45">
                          <ArrowRight className="size-4" />
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile"
            initial={{ clipPath: "circle(0% at 92% 40px)" }}
            animate={{ clipPath: "circle(150% at 92% 40px)" }}
            exit={{ clipPath: "circle(0% at 92% 40px)" }}
            transition={{ duration: 0.8, ease: easeInOut }}
            className="fixed inset-0 z-[45] bg-ink lg:hidden"
            data-lenis-prevent
          >
            <div aria-hidden className="pointer-events-none absolute -right-40 top-20 size-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(11,95,255,0.40),transparent)]" />
            <div className="shell relative flex h-full flex-col overflow-y-auto pb-10 pt-28">
              <nav className="flex flex-col">
                <MItem i={0}>
                  <button type="button" onClick={() => setSvcOpen((v) => !v)}
                    className="flex w-full items-center justify-between py-3 font-serif text-5xl">
                    Services <ChevronDown className={cn("size-7 transition-transform duration-300", svcOpen && "rotate-180")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {svcOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                        <ul className="grid grid-cols-2 gap-x-6 pb-4 pt-2">
                          {services.map((s) => (
                            <li key={s.href}><Link href={s.href} className="block py-2 text-ice/70">{s.label}</Link></li>
                          ))}
                        </ul>
                        <p className="eyebrow pt-2">Benefits</p>
                        <ul className="grid grid-cols-2 gap-x-6 pb-4 pt-2">
                          {benefits.map((s) => (
                            <li key={s.href}><Link href={s.href} className="block py-2 text-ice/70">{s.label}</Link></li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </MItem>
                {mainNav.map((l, i) => (
                  <MItem key={l.href} i={i + 1}>
                    <Link href={l.href} className="block py-3 font-serif text-5xl">{l.label}</Link>
                  </MItem>
                ))}
              </nav>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.6, ease }}
                className="mt-auto space-y-6 pt-10">
                <Button href={site.bookingUrl} size="lg">Book A Session</Button>
                <div className="space-y-1 text-sm text-mist">
                  <a href={site.phoneHref} className="block">{site.phone}</a>
                  <a href={`mailto:${site.email}`} className="block">{site.email}</a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MItem({ children, i }: { children: React.ReactNode; i: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease, delay: 0.2 + i * 0.06 }} className="border-b border-white/[0.08]">
      {children}
    </motion.div>
  );
}
