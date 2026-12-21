import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { img } from "@/lib/images";
import { groupOptions, included, memberships, punchCards, singleSessionGiftUrl, specialMemberships } from "@/lib/pricing";
import { pad } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { RevealImage } from "@/components/motion/RevealImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Button } from "@/components/ui/Button";
import { Glow } from "@/components/ui/Glow";
import { ArrowRight, Check } from "@/components/ui/Icons";
import { FadeImage } from "@/components/ui/FadeImage";
import { PlanCard } from "@/components/pricing/PlanCard";
import { CtaBlock } from "@/components/blocks/Blocks";

export const metadata: Metadata = {
  title: "Pricing & Memberships | Kuul Club South Jordan",
  description: "Compare memberships, punch passes, and $40 recovery sessions at Kuul in South Jordan. First-time local guests pay $20 with code TRYKUUL.",
  alternates: { canonical: "/pricing/" },
  openGraph: { images: [img.pricingHero] },
};

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-32 text-center md:pb-16 md:pt-48">
        <Glow />
        <div className="shell relative">
          <Reveal><span className="eyebrow">Pricing & memberships · South Jordan</span></Reveal>
          <SplitText as="h1" text="Recovery at your pace." accent={["pace."]} className="display-1 mx-auto mt-6 max-w-4xl" delay={0.3} />
          <Reveal delay={0.6}><p className="mx-auto mt-6 max-w-xl text-lg text-mist">Explore 20+ recovery tools in one visit, at your own pace.</p></Reveal>
        </div>
      </section>

      <section className="pb-12 md:pb-20">
        <div className="shell grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <SpotlightCard highlight className="h-full p-8 md:p-12">
              <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(46,168,255,0.40),transparent)]" />
              <p className="eyebrow relative">New to Kuul?</p>
              <h2 className="relative mt-5 font-serif text-4xl md:text-5xl">First Visit</h2>
              <p className="relative mt-6 flex items-baseline gap-3">
                <span className="text-gradient font-serif text-7xl tracking-tight md:text-8xl">$20</span>
                <span className="text-mist">with TRYKUUL</span>
              </p>
              <p className="relative mt-6 max-w-md text-lg text-ice/75">
                First-time local guests pay $20 for an All-Inclusive Recovery Session with code <strong className="text-ice">TRYKUUL</strong>.
              </p>
              <div className="relative mt-10"><Button href={site.bookingUrl} size="lg">Book Your $20 First Visit</Button></div>
              <p className="relative mt-6 text-sm text-mist">Hyperbaric chamber access is included on your first visit. After that, access requires a membership.</p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <SpotlightCard className="h-full p-8 md:p-12">
              <p className="eyebrow">Drop in anytime</p>
              <h2 className="mt-5 font-serif text-4xl md:text-5xl">Single Session</h2>
              <p className="mt-6 flex items-baseline gap-3">
                <span className="font-serif text-7xl tracking-tight md:text-8xl">$40</span>
                <span className="text-mist">per visit</span>
              </p>
              <p className="mt-6 max-w-md text-lg text-ice/75">Build your visit around the tools you want to use. Book ahead or walk in.</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button href={site.bookingUrl} size="lg">Book A Single Session</Button>
                <Button href={singleSessionGiftUrl} variant="ghost" size="lg">Buy Now, Visit Later</Button>
              </div>
              <p className="mt-6 text-sm text-mist">Buy a $40 session for yourself or as a gift. Choose a date later.</p>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="shell">
          <RevealImage src={img.pricingHero} alt="Kuul Recovery Club" sizes="100vw"
            className="aspect-[16/9] rounded-[2rem] border border-white/[0.08] md:aspect-[21/8]" />
        </div>
      </section>

      <section className="py-12 md:py-24 lg:py-32">
        <div className="shell">
          <SectionHeading align="center" title="Make recovery a routine." accent={["routine."]}
            intro="Pick a membership by how often you visit and when you like to come in." />
          <Reveal className="mt-8 md:mt-14">
            <div className="glass grid gap-6 rounded-3xl p-6 sm:p-8 md:grid-cols-[auto_1fr] md:items-center md:gap-12 md:p-10">
              <h3 className="font-serif text-3xl md:max-w-[14ch]">Included with every membership</h3>
              <ul className="grid gap-4 md:grid-cols-3">
                {included.map((t) => (
                  <li key={t} className="flex gap-3 text-ice/80"><Check className="mt-1 size-4 shrink-0 text-brand" />{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {memberships.map((p, i) => <Reveal key={p.name} delay={i * 0.08} className="h-full"><PlanCard plan={p} /></Reveal>)}
          </div>

          <Reveal className="mt-14 text-center md:mt-24"><span className="eyebrow">Weekday access and unlimited hyperbaric options</span></Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {specialMemberships.map((p, i) => <Reveal key={p.name} delay={i * 0.08} className="h-full"><PlanCard plan={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-ink-2/40 py-12 md:py-24 lg:py-32">
        <div className="shell">
          <SectionHeading align="center" title="Visit when it works for you."
            intro="Punch cards give you prepaid visits without a monthly membership." />
          <Reveal><p className="mx-auto mt-4 max-w-2xl text-center text-mist">
            Explore 20+ recovery tools at your own pace, with no time limit on each visit. Hyperbaric chamber access is excluded.
          </p></Reveal>
          <div className="mx-auto mt-8 grid max-w-4xl md:mt-14 gap-5 md:grid-cols-2">
            {punchCards.map((p, i) => <Reveal key={p.name} delay={i * 0.08} className="h-full"><PlanCard plan={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 lg:py-32">
        <div className="shell">
          <SectionHeading title="Group Options" intro="Bring your company, team, or friends. We’ll build a plan around your group." />
          <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
            {groupOptions.map((g, i) => (
              <Reveal key={g.href} delay={i * 0.08}>
                <Link href={g.href}
                  className="img-frame group relative isolate flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-3 p-7 transition-colors duration-500 hover:border-brand/50 md:aspect-[4/5] lg:aspect-square">
                  <FadeImage src={g.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw"
                    className="-z-20 object-cover group-hover:scale-[1.04]" />
                  <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/55 to-ink/10" />
                  <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-brand-deep/35 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  <span className="glass w-fit rounded-full px-3 py-1 font-mono text-xs text-ice">{pad(i + 1)}</span>
                  <span className="flex items-end justify-between gap-4">
                    <span>
                      <span className="block font-serif text-4xl leading-tight">{g.label}</span>
                      <span className="mt-2 block text-sm text-ice/80">{g.desc}</span>
                    </span>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/25 bg-ink/40 transition-colors duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-ink">
                      <ArrowRight className="size-4" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock title="Start with one visit." body="We’ll show you around and help you pick a place to start."
        cta={{ label: "Book Your $20 First Visit", href: site.bookingUrl }} />
    </>
  );
}
