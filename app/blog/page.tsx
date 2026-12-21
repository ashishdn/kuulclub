import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Glow } from "@/components/ui/Glow";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { CtaBlock } from "@/components/blocks/Blocks";

export const metadata: Metadata = {
  title: "Recovery Blog: Cold Plunge, Sauna & Red Light | Kuul Club",
  description: "Guides on cold plunge, sauna, red light therapy, HBOT, and compression from Kuul Recovery Club in South Jordan, UT.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-8 pt-32 text-center md:pb-12 md:pt-48">
        <Glow />
        <div className="shell relative">
          <Reveal><span className="eyebrow">Recovery Blog</span></Reveal>
          <SplitText as="h1" text="Learn to recover better." accent={["better."]} className="display-1 mx-auto mt-6 max-w-4xl" delay={0.3} />
          <Reveal delay={0.6}>
            <p className="mx-auto mt-8 max-w-2xl text-lg text-ice/70 md:text-xl">
              Practical guides on cold plunge, sauna, red light, and more — written for real people, not just pros.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-12">
        <div className="shell"><BlogGrid /></div>
      </section>

      <CtaBlock title="Ready to try it yourself?" body={site.promoNote}
        cta={{ label: "Book Your $20 First Visit", href: site.bookingUrl }} />
    </>
  );
}
