import type { Metadata } from "next";
import { faqGroups } from "@/lib/faq";
import { pad } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Accordion } from "@/components/ui/Accordion";
import { Glow } from "@/components/ui/Glow";
import { ArrowRight } from "@/components/ui/Icons";
import { RevealImage } from "@/components/motion/RevealImage";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Kuul Recovery Club FAQ | Visits, Pricing & Memberships",
  description: "Get answers to FAQs about Kuul Club in South Jordan. Learn about walk-in policies, memberships, modalities, and gear.",
  alternates: { canonical: "/faq/" },
};

export default function FaqPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-32 text-center md:pb-20 md:pt-48">
        <Glow />
        <div className="shell relative">
          <Reveal><span className="eyebrow">FAQ</span></Reveal>
          <SplitText as="h1" text="Frequently Asked Questions" accent={["Questions"]} className="display-1 mx-auto mt-6 max-w-4xl" delay={0.2} />
        </div>
      </section>

      <section className="pb-16 md:pb-32">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
            <nav aria-label="FAQ categories" className="space-y-2">
              {faqGroups.map((g, i) => (
                <Reveal key={g.id} delay={i * 0.06}>
                  <a href={`#${g.id}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] px-5 py-4 text-ice/80 transition-colors duration-300 hover:border-brand/40 hover:text-ice">
                    <span>{g.title}</span>
                    <span className="flex items-center gap-3 font-mono text-xs text-mist">
                      {pad(g.items.length)}
                      <ArrowRight className="size-4 -translate-x-1 text-brand opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </span>
                  </a>
                </Reveal>
              ))}
            </nav>
            <RevealImage src={img.frontDesk} alt="The front desk at Kuul Recovery Club" sizes="30vw"
              className="mt-6 hidden aspect-[4/3] rounded-[1.75rem] border border-white/[0.08] lg:block" />
            </div>
          </aside>
          <div className="space-y-14 lg:col-span-8 lg:space-y-20">
            {faqGroups.map((g) => (
              <div key={g.id} id={g.id}>
                <Reveal><h2 className="font-serif text-4xl md:text-5xl">{g.title}</h2></Reveal>
                <Reveal className="mt-8"><Accordion items={g.items} defaultOpen={null} /></Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
