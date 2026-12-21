import Link from "next/link";
import { services } from "@/lib/site";

export function ServiceMarquee() {
  const items = [...services, ...services];
  return (
    <section aria-label="Services" className="relative overflow-hidden border-y border-white/[0.06] bg-ink-2/60 py-8">
      <div className="mask-x pause-hover">
        <div className="animate-marquee flex w-max items-center" style={{ "--dur": "45s" } as React.CSSProperties}>
          {items.map((s, i) => {
            const dup = i >= services.length;
            return (
              <Link key={i} href={s.href} aria-hidden={dup} tabIndex={dup ? -1 : undefined}
                className="group flex items-center whitespace-nowrap font-serif text-4xl text-ice/85 transition-colors duration-500 hover:text-ice md:text-6xl">
                <span className="px-10 transition-colors duration-500 group-hover:text-brand-2">{s.label}</span>
                <span className="size-2 rounded-full bg-brand shadow-[0_0_20px_4px_rgba(46,168,255,0.6)]" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
