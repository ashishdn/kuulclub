import Image from "next/image";
import { reviews, reviewSummary } from "@/lib/home";
import { img } from "@/lib/images";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Icons";

type R = (typeof reviews)[number];

function Row({ items, reverse, dur }: { items: R[]; reverse?: boolean; dur: string }) {
  const half = Array.from({ length: Math.ceil(6 / items.length) }).flatMap(() => items);
  const list = [...half, ...half];
  return (
    <div className="animate-marquee flex w-max gap-5" style={{ "--dur": dur, animationDirection: reverse ? "reverse" : "normal" } as React.CSSProperties}>
      {list.map((r, i) => (
        <figure key={i} aria-hidden={i >= half.length}
          className="w-[320px] shrink-0 rounded-3xl border border-white/[0.08] bg-ink-2/80 p-7 transition-colors duration-500 hover:border-brand/30 md:w-[400px]">
          <Stars />
          <blockquote className="mt-5 text-[17px] leading-relaxed text-ice/90">“{r.text}”</blockquote>
          <figcaption className="mt-6 flex items-center justify-between gap-4 text-sm">
            <span className="font-medium text-ice">{r.name}</span>
            <span className="text-mist">Posted on Google</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section className="relative overflow-hidden py-14 md:py-28 lg:py-40">
      <div className="shell flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading title="What guests say" accent={["guests"]} />
        <Reveal>
          <div className="glass flex flex-wrap items-center gap-5 rounded-2xl p-5">
            <Image src={img.googleAvatar} alt="Kuul Recovery Club" width={48} height={48} className="size-12 rounded-full" />
            <div>
              <p className="font-medium">Kuul Recovery Club</p>
              <Stars className="mt-1" />
              <p className="mt-1 text-sm text-mist"><strong className="text-ice">{reviewSummary.count} Google reviews</strong></p>
            </div>
            <a href={reviewSummary.writeUrl} target="_blank" rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-4 py-2 text-sm transition-colors hover:border-brand hover:text-brand-2">
              Write a review
            </a>
          </div>
        </Reveal>
      </div>
      <div className="mask-x pause-hover mt-10 space-y-4 md:mt-16 md:space-y-5">
        <Row items={reviews.slice(0, 4)} dur="60s" />
        <Row items={reviews.slice(4)} dur="50s" reverse />
      </div>
    </section>
  );
}
