import Image from "next/image";
import Link from "next/link";
import { quickLinks, site } from "@/lib/site";
import { img } from "@/lib/images";
import { SmartLink } from "@/components/ui/SmartLink";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-2">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(11,95,255,0.32),transparent)]" />
      <div className="shell relative grid gap-10 pb-12 pt-16 md:gap-14 md:pb-16 md:pt-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="Kuul Club home">
            <Image src={img.logo} alt="Kuul Club" width={160} height={56} className="h-12 w-auto" />
          </Link>
          <p className="mt-8 max-w-sm text-lg leading-relaxed text-ice/80">
            Recovery tools for athletes, active adults, and anyone who wants to feel better.
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist">
            Kuul is a wellness facility, not a medical clinic. Our services are for general recovery and do not replace professional medical advice.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-ice/80 transition-colors duration-300 hover:border-brand hover:text-ice">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Quick Links" className="lg:col-span-2">
          {quickLinks.map((l) => (
            <li key={l.href}><SmartLink href={l.href} className="link-u text-ice/85 hover:text-ice">{l.label}</SmartLink></li>
          ))}
        </FooterCol>

        <FooterCol title="Opening Hours" className="lg:col-span-3">
          {site.hours.map(([d, h]) => (
            <li key={d} className="flex justify-between gap-6 border-b border-white/[0.06] pb-3 text-ice/85">
              <span>{d}</span><span className="text-ice">{h}</span>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Contact" className="lg:col-span-3">
          <li><a href={`mailto:${site.email}`} className="link-u text-ice/85 hover:text-ice">{site.email}</a></li>
          <li><a href={site.phoneHref} className="link-u text-ice/85 hover:text-ice">{site.phone}</a></li>
          <li>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-u text-ice/85 hover:text-ice">
              {site.address[0]}<br />{site.address[1]}
            </a>
          </li>
        </FooterCol>
      </div>

      <div className="shell relative flex flex-col gap-4 border-t border-white/[0.06] py-8 text-sm text-mist md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Kuul Club. All rights reserved.</p>
        <a href="#main" className="link-u hover:text-ice">Back to top ↑</a>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="eyebrow">{title}</h2>
      <ul className="mt-6 space-y-3.5 text-[16px]">{children}</ul>
    </div>
  );
}
