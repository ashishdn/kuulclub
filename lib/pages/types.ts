export type CTA = { label: string; href: string; note?: string };

/** Shared by every block: optional anchor id + small label above the title. */
type Base = { id?: string; eyebrow?: string };
/** Optional CTA row / closing sentence rendered under a block. */
type Extras = { cta?: CTA; secondary?: CTA; after?: string };

export type Tier = { title: string; price: string; detail?: string; body: string };

/*
 * Text fields support **bold** and [links](/path/).
 * Card / step / tier bodies also support blank lines ("\n\n") for multiple paragraphs.
 */
export type Block =
  | (Base & Extras & { type: "prose"; title: string; body: string[]; image?: string; alt?: string })
  | (Base & Extras & { type: "cards"; title: string; intro?: string; items: { title: string; body: string }[] })
  | (Base & { type: "split"; items: { title: string; body: string; label?: string; meta?: string[] }[] })
  | (Base & Extras & { type: "gallery"; title: string; intro?: string; images: { src: string; alt: string; caption?: string }[] })
  | (Base & Extras & { type: "media"; title: string; body: string[]; image: string; alt: string; reverse?: boolean })
  | (Base & Extras & { type: "steps"; title: string; intro?: string; items: string[] })
  | (Base & Extras & { type: "tiers"; title: string; intro?: string; items: Tier[] })
  | (Base & { type: "list"; title: string; intro?: string; items: string[]; outro?: string })
  | (Base & { type: "faq"; title?: string; items: { q: string; a: string }[] })
  | (Base & { type: "cta"; title?: string; body?: string; cta: CTA; secondary?: CTA });

export type PageData = {
  meta: { title: string; description: string; image?: string };
  hero: { eyebrow?: string; title: string; intro?: string; cta?: CTA; secondary?: CTA; image?: string; imageAlt?: string };
  blocks: Block[];
};
