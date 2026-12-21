import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { img } from "@/lib/images";
import { Reveal } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";
import { SplitText } from "@/components/motion/SplitText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Glow } from "@/components/ui/Glow";
import { Button } from "@/components/ui/Button";
import { Clock, Mail, Phone, Pin } from "@/components/ui/Icons";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Kuul Recovery Club | South Jordan, UT",
  description: "Questions about your first visit, memberships, or recovery tools? Call, email, or visit Kuul Recovery Club at 11224 S Redwood Rd, South Jordan, UT.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-32 text-center md:pb-20 md:pt-48">
        <Glow />
        <div className="shell relative">
          <Reveal><span className="eyebrow">Contact Kuul Recovery Club</span></Reveal>
          <SplitText as="h1" text="We’re here to help you recover better." accent={["better."]} className="display-1 mx-auto mt-6 max-w-5xl" delay={0.3} />
          <Reveal delay={0.6}>
            <p className="mx-auto mt-8 max-w-2xl text-lg text-ice/70 md:text-xl">
              Have questions about your first visit, memberships, or what recovery tools are right for you? Call, email, or send us a message.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-12 md:pb-24 lg:pb-32">
        <div className="shell grid gap-5 lg:grid-cols-12">
          <div className="grid gap-5 lg:col-span-5">
            <Reveal>
              <SpotlightCard className="p-8 md:p-10">
                <h2 className="flex items-center gap-3 font-serif text-3xl"><Clock className="size-6 text-brand" />Opening Hours</h2>
                <ul className="mt-6 space-y-3">
                  {site.hours.map(([d, h]) => (
                    <li key={d} className="flex justify-between gap-6 border-b border-white/[0.06] pb-3 text-ice/75">
                      <span>{d}</span><span className="text-ice">{h}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
            <Reveal delay={0.08}>
              <SpotlightCard className="p-8 md:p-10">
                <h2 className="font-serif text-3xl">Contact Info</h2>
                <ul className="mt-6 space-y-4 text-ice/80">
                  <li><a href={site.phoneHref} className="flex items-center gap-3 hover:text-ice"><Phone className="size-5 text-brand" />{site.phone}</a></li>
                  <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-ice"><Mail className="size-5 text-brand" />{site.email}</a></li>
                  <li className="flex items-start gap-3"><Pin className="mt-0.5 size-5 shrink-0 text-brand" /><span>{site.address[0]}<br />{site.address[1]}</span></li>
                </ul>
                <div className="mt-8"><Button href={site.mapsUrl} variant="ghost">Get Directions on Google Maps</Button></div>
              </SpotlightCard>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-7">
            <SpotlightCard highlight className="h-full p-8 md:p-12">
              <h2 className="font-serif text-4xl md:text-5xl">Send us a message</h2>
              <p className="mt-4 text-mist">We’ll get back to you as soon as we can.</p>
              <div className="mt-10"><ContactForm /></div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <section className="pb-12 md:pb-24 lg:pb-32">
        <div className="shell grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal><span className="eyebrow">Find us</span></Reveal>
            <SplitText as="h2" text="Visit Kuul Recovery Club in South Jordan" className="display-2 mt-5" />
            <Reveal delay={0.15}>
              <div className="mt-8 space-y-4 text-lg leading-relaxed text-ice/75">
                <h3 className="font-serif text-2xl text-ice">Planning your first visit?</h3>
                <p>
                  See <Link href="/what-to-expect/" className="link-u text-brand-2">what to expect</Link>, or{" "}
                  <a href={site.bookingUrl} className="link-u text-brand-2">book a recovery session</a>. You can also call{" "}
                  <a href={site.phoneHref} className="link-u text-brand-2">{site.phone}</a> or email{" "}
                  <a href={`mailto:${site.email}`} className="link-u text-brand-2">{site.email}</a>.
                </p>
              </div>
            </Reveal>
            <RevealImage src={img.building} alt="The Kuul Recovery Club building in South Jordan"
              sizes="(min-width:1024px) 40vw, 100vw" className="mt-10 aspect-[16/10] rounded-[1.75rem] border border-white/[0.08]" />
          </div>
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-[2rem] border border-white/[0.08] bg-ink-3">
              <iframe
                title="Map to Kuul Recovery Club"
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full grayscale invert-[0.92] hue-rotate-180 md:aspect-[16/10]"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
