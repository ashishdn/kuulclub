import type { PageData } from "@/lib/pages";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { RevealImage } from "@/components/motion/RevealImage";
import { Rich } from "@/components/ui/Rich";
import { Glow } from "@/components/ui/Glow";
import { CtaRow } from "./Blocks";

export function PageHero({ hero }: { hero: PageData["hero"] }) {
  const hasCta = Boolean(hero.cta || hero.secondary);

  if (hero.image) {
    return (
      <section className="relative overflow-hidden pb-10 pt-28 md:pb-24 md:pt-40">
        <Glow className="left-1/4" />
        <div className="shell relative grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            {hero.eyebrow && <Reveal><span className="eyebrow">{hero.eyebrow}</span></Reveal>}
            <SplitText as="h1" text={hero.title} className="display-1 mt-6" delay={0.3} />
            {hero.intro && (
              <Reveal delay={0.6}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ice/70 md:text-xl"><Rich text={hero.intro} /></p>
              </Reveal>
            )}
            {hasCta && (
              <Reveal delay={0.75} className="mt-8 md:mt-10">
                <CtaRow cta={hero.cta} secondary={hero.secondary} size="lg" />
              </Reveal>
            )}
          </div>
          <div className="lg:col-span-6">
            <RevealImage src={hero.image} alt={hero.imageAlt ?? ""} priority delay={0.2}
              className="aspect-[4/3] rounded-[2rem] border border-white/[0.08] sm:aspect-[16/11] lg:aspect-auto lg:h-[min(66vh,560px)]" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden pb-10 pt-32 text-center md:pb-24 md:pt-48">
      <Glow />
      <div className="shell relative flex flex-col items-center">
        {hero.eyebrow && <Reveal><span className="eyebrow">{hero.eyebrow}</span></Reveal>}
        <SplitText as="h1" text={hero.title} className="display-1 mx-auto mt-6 max-w-5xl" delay={0.3} />
        {hero.intro && (
          <Reveal delay={0.6}><p className="mx-auto mt-8 max-w-2xl text-lg text-ice/70 md:text-xl"><Rich text={hero.intro} /></p></Reveal>
        )}
        {hasCta && (
          <Reveal delay={0.75} className="mt-8 md:mt-10">
            <CtaRow cta={hero.cta} secondary={hero.secondary} center size="lg" />
          </Reveal>
        )}
      </div>
    </section>
  );
}
