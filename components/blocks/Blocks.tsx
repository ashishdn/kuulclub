import type { Block, CTA } from "@/lib/pages";
import { cn, pad } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { RevealImage } from "@/components/motion/RevealImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Paras, Rich } from "@/components/ui/Rich";
import { Check } from "@/components/ui/Icons";

const SECTION = "py-12 md:py-24 lg:py-32";

type B<T extends Block["type"]> = Extract<Block, { type: T }>;

/** Primary + optional ghost button, with an optional small note underneath. */
export function CtaRow({ cta, secondary, center, size }: { cta?: CTA; secondary?: CTA; center?: boolean; size?: "md" | "lg" }) {
  if (!cta && !secondary) return null;
  return (
    <div className={cn("flex flex-col gap-4", center && "items-center")}>
      <div className={cn("flex flex-wrap gap-4", center && "justify-center")}>
        {cta && <Button href={cta.href} size={size}>{cta.label}</Button>}
        {secondary && <Button href={secondary.href} variant="ghost" size={size}>{secondary.label}</Button>}
      </div>
      {cta?.note && <p className={cn("max-w-md text-sm text-mist", center && "text-center")}><Rich text={cta.note} /></p>}
    </div>
  );
}

function Extras({ cta, secondary, after, center }: { cta?: CTA; secondary?: CTA; after?: string; center?: boolean }) {
  if (!cta && !secondary && !after) return null;
  return (
    <Reveal className={cn("mt-8 flex flex-col gap-6 md:mt-12", center ? "items-center text-center" : "items-start")}>
      {after && <p className="text-lg text-ice/80"><Rich text={after} /></p>}
      <CtaRow cta={cta} secondary={secondary} center={center} />
    </Reveal>
  );
}

function Prose(b: B<"prose">) {
  // Short copy can't balance a tall photo beside it, so the photo goes under the text instead.
  const short = b.body.join(" ").length < 520;
  return (
    <section id={b.id} className={SECTION}>
      <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            {b.eyebrow && <Reveal><span className="eyebrow">{b.eyebrow}</span></Reveal>}
            <SplitText as="h2" text={b.title} className={cn("display-2", b.eyebrow && "mt-5")} />
            {b.image && !short && (
              <RevealImage src={b.image} alt={b.alt ?? ""} sizes="(min-width:1024px) 38vw, 100vw"
                className="mt-8 aspect-[16/10] rounded-[1.75rem] border border-white/[0.08] lg:mt-10 lg:aspect-[3/2]" />
            )}
          </div>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ice/75 md:space-y-6 md:text-xl lg:col-span-7">
          {b.body.map((p, i) => <Reveal key={i} delay={i * 0.05}><p><Rich text={p} /></p></Reveal>)}
          <Extras cta={b.cta} secondary={b.secondary} after={b.after} />
          {b.image && short && (
            <RevealImage src={b.image} alt={b.alt ?? ""} sizes="(min-width:1024px) 55vw, 100vw"
              className="!mt-8 aspect-[16/10] rounded-[1.75rem] border border-white/[0.08] md:!mt-10 lg:aspect-[16/9]" />
          )}
        </div>
      </div>
    </section>
  );
}

function Cards(b: B<"cards">) {
  const n = b.items.length;
  return (
    <section id={b.id} className={SECTION}>
      <div className="shell">
        <SectionHeading eyebrow={b.eyebrow} title={b.title} intro={b.intro} />
        <div className={cn("mt-8 grid gap-4 md:mt-14 md:gap-5 md:grid-cols-2", n % 3 === 0 && "lg:grid-cols-3")}>
          {b.items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 0.08} className="h-full">
              <SpotlightCard className="h-full p-8 md:p-10">
                <span className="font-mono text-xs text-brand">{pad(i + 1)}</span>
                <h3 className="mt-6 font-serif text-3xl leading-tight">{it.title}</h3>
                <div className="mt-4 space-y-3 leading-relaxed text-mist"><Paras text={it.body} /></div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
        <Extras cta={b.cta} secondary={b.secondary} after={b.after} />
      </div>
    </section>
  );
}

function Split(b: B<"split">) {
  return (
    <section id={b.id} className="pb-12 md:pb-24 lg:pb-32">
      <div className="shell grid gap-5 lg:grid-cols-2">
        {b.items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.1} className="h-full">
            <SpotlightCard className="h-full p-8 md:p-12">
              <div aria-hidden className={cn("pointer-events-none absolute -top-24 size-72 rounded-full", i === 0 ? "-left-20 bg-[radial-gradient(closest-side,rgba(46,168,255,0.32),transparent)]" : "-right-20 bg-[radial-gradient(closest-side,rgba(11,95,255,0.48),transparent)]")} />
              <h3 className="relative font-serif text-4xl md:text-5xl">{it.title}</h3>
              <p className="relative mt-6 text-lg leading-relaxed text-ice/75">{it.body}</p>
              {it.meta && (
                <div className="relative mt-10 border-t border-white/[0.08] pt-8">
                  {it.label && <p className="eyebrow">{it.label}</p>}
                  <ul className="mt-5 flex flex-wrap gap-3">
                    {it.meta.map((m) => <li key={m} className="glass rounded-full px-4 py-2 text-sm text-ice/85">{m}</li>)}
                  </ul>
                </div>
              )}
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Gallery(b: B<"gallery">) {
  const three = b.images.length === 3;
  return (
    <section id={b.id} className={SECTION}>
      <div className="shell">
        <SectionHeading eyebrow={b.eyebrow} title={b.title} intro={b.intro} />
        {/* One even row on tablet/laptop (first photo a little wider) so no photo outgrows the screen. */}
        <div className={cn("mt-8 grid gap-4 md:mt-14 md:gap-5",
          three ? "md:grid-cols-[1.35fr_1fr_1fr]" : "md:grid-cols-2")}>
          {b.images.map((im, i) => (
            <figure key={im.src} className="flex flex-col">
              <RevealImage src={im.src} alt={im.alt} delay={i * 0.08}
                sizes={three ? (i === 0 ? "(min-width:768px) 40vw, 100vw" : "(min-width:768px) 30vw, 100vw") : "(min-width:768px) 50vw, 100vw"}
                className="aspect-[4/3] rounded-[1.75rem] border border-white/[0.08] md:aspect-auto md:h-[clamp(260px,46vh,380px)]" />
              {im.caption && <figcaption className="mt-3 text-sm italic text-mist">{im.caption}</figcaption>}
            </figure>
          ))}
        </div>
        <Extras cta={b.cta} secondary={b.secondary} after={b.after} />
      </div>
    </section>
  );
}

function Media(b: B<"media">) {
  return (
    <section id={b.id} className={SECTION}>
      <div className="shell grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
        <RevealImage src={b.image} alt={b.alt}
          className={cn("aspect-[4/3] rounded-[2rem] border border-white/[0.08] lg:aspect-auto lg:h-[min(64vh,540px)]", b.reverse && "lg:order-2")} />
        <div>
          {b.eyebrow && <Reveal><span className="eyebrow">{b.eyebrow}</span></Reveal>}
          <SplitText as="h2" text={b.title} className={cn("display-2", b.eyebrow && "mt-5")} />
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-ice/75">
            {b.body.map((p, i) => <Reveal key={i} delay={0.1 + i * 0.05}><p><Rich text={p} /></p></Reveal>)}
          </div>
          <Extras cta={b.cta} secondary={b.secondary} after={b.after} />
        </div>
      </div>
    </section>
  );
}

function Steps(b: B<"steps">) {
  return (
    <section id={b.id} className={cn(SECTION, "border-y border-white/[0.06] bg-ink-2/40")}>
      <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading eyebrow={b.eyebrow} title={b.title} intro={b.intro} />
            <Extras cta={b.cta} secondary={b.secondary} />
          </div>
        </div>
        <div className="lg:col-span-7">
          <ol className="space-y-4">
            {b.items.map((t, i) => (
              <Reveal as="li" key={i} delay={i * 0.1}
                className="flex gap-6 rounded-3xl border border-white/[0.08] bg-ink/60 p-7 transition-colors duration-500 hover:border-brand/30 md:p-9">
                <span className="font-serif text-6xl leading-none text-brand/80">{i + 1}</span>
                <div className="space-y-3 pt-2 text-lg leading-relaxed text-ice/75"><Paras text={t} /></div>
              </Reveal>
            ))}
          </ol>
          <Extras after={b.after} />
        </div>
      </div>
    </section>
  );
}

function Tiers(b: B<"tiers">) {
  const n = b.items.length;
  return (
    <section id={b.id} className={cn(SECTION, "border-y border-white/[0.06] bg-ink-2/40")}>
      <div className="shell">
        <SectionHeading eyebrow={b.eyebrow} title={b.title} intro={b.intro} />
        <div className={cn("mt-8 grid gap-4 md:mt-14 md:gap-5 md:grid-cols-2", n === 3 && "lg:grid-cols-3", n === 2 && "max-w-5xl")}>
          {b.items.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.08} className="h-full">
              <SpotlightCard className="flex h-full flex-col p-8 md:p-10">
                <h3 className="font-serif text-3xl">{t.title}</h3>
                <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-serif text-5xl tracking-tight md:text-6xl">{t.price}</span>
                  {t.detail && <span className="text-mist">{t.detail}</span>}
                </p>
                <div className="mt-8 space-y-3 border-t border-white/[0.08] pt-8 leading-relaxed text-ice/75"><Paras text={t.body} /></div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
        <Extras cta={b.cta} secondary={b.secondary} after={b.after} />
      </div>
    </section>
  );
}

function List(b: B<"list">) {
  return (
    <section id={b.id} className={SECTION}>
      <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32"><SectionHeading eyebrow={b.eyebrow} title={b.title} intro={b.intro} /></div>
        </div>
        <div className="lg:col-span-7">
          <ul className="border-t border-white/[0.08]">
            {b.items.map((t, i) => (
              <Reveal as="li" key={i} delay={i * 0.05} className="group flex items-start gap-5 border-b border-white/[0.08] py-5 text-lg text-ice/80">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                  <Check className="size-3.5" />
                </span>
                <span><Rich text={t} /></span>
              </Reveal>
            ))}
          </ul>
          {b.outro && <Reveal><p className="mt-8 text-lg text-mist"><Rich text={b.outro} /></p></Reveal>}
        </div>
      </div>
    </section>
  );
}

function Faq(b: B<"faq">) {
  return (
    <section id={b.id} className={SECTION}>
      <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
        {b.title && <div className="lg:col-span-4"><SectionHeading eyebrow={b.eyebrow} title={b.title} /></div>}
        <Reveal className={b.title ? "lg:col-span-8" : "lg:col-span-10 lg:col-start-2"}>
          <Accordion items={b.items} />
        </Reveal>
      </div>
    </section>
  );
}

export function CtaBlock({ id, title, body, cta, secondary }: { id?: string; title?: string; body?: string; cta: CTA; secondary?: CTA }) {
  return (
    <section id={id} className={SECTION}>
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-ink-3 px-6 py-14 text-center sm:px-10 md:px-20 md:py-28">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(46,168,255,0.28),transparent_70%)]" />
            <div aria-hidden className="absolute -bottom-60 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(11,95,255,0.48),transparent)]" />
            <div className="relative mx-auto max-w-3xl">
              {title && <SplitText as="h2" text={title} className="display-2" />}
              {body && <p className={cn("text-lg leading-relaxed text-ice/75", title && "mt-6")}><Rich text={body} /></p>}
              <div className="mt-10"><CtaRow cta={cta} secondary={secondary} center size="lg" /></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "prose": return <Prose key={i} {...b} />;
          case "cards": return <Cards key={i} {...b} />;
          case "split": return <Split key={i} {...b} />;
          case "gallery": return <Gallery key={i} {...b} />;
          case "media": return <Media key={i} {...b} />;
          case "steps": return <Steps key={i} {...b} />;
          case "tiers": return <Tiers key={i} {...b} />;
          case "list": return <List key={i} {...b} />;
          case "faq": return <Faq key={i} {...b} />;
          case "cta": return <CtaBlock key={i} id={b.id} title={b.title} body={b.body} cta={b.cta} secondary={b.secondary} />;
        }
      })}
    </>
  );
}
