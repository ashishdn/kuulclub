import { mailto, site } from "../site";
import type { CTA } from "./types";

export const BOOK = site.bookingUrl;
export const PROMO = site.promoNote;

export const BOOK_CTA: CTA = { label: "Book a Recovery Session", href: BOOK, note: PROMO };
export const BOOK_ALL_IN: CTA = { label: "Book an All-Inclusive Recovery Session", href: BOOK, note: PROMO };
export const INTRO_CTA: CTA = { label: "Schedule your $20 Intro Session", href: BOOK, note: PROMO };
export const MEMBERSHIP: CTA = { label: "See Membership Plans", href: "/pricing/" };
export const CONTACT: CTA = { label: "Contact Us Today", href: "/contact/" };
export const CALL: CTA = { label: `Call ${site.phone}`, href: site.phoneHref };

export const emailCta = (label: string, subject?: string): CTA => ({ label, href: mailto(subject) });
