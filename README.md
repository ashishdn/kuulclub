# Kuul Club — Next.js site

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| What | File |
| --- | --- |
| Phone, email, hours, booking link, nav menus | `lib/site.ts` |
| Image URLs | `lib/images.ts` |
| Home page text (experiences, goals tabs, reviews) | `lib/home.ts` |
| Pricing plans | `lib/pricing.ts` |
| FAQ page | `lib/faq.ts` |
| Blog listing | `lib/blog.ts` |
| Service pages (cold plunge, sauna, contrast, red light, HBOT, compression, massage, more) | `lib/pages/services.ts` |
| Benefit pages (athletic, longevity, pain, stress & sleep) | `lib/pages/benefits.ts` |
| Group pages (corporate, buyouts, team) | `lib/pages/groups.ts` |
| What to Expect, Founder's Story | `lib/pages/info.ts` |

Every page in `lib/pages/*` is rendered by `app/[slug]/page.tsx` from a list of blocks
(`prose`, `cards`, `split`, `gallery`, `media`, `steps`, `tiers`, `list`, `faq`, `cta`; see `lib/pages/types.ts`).
Text supports `**bold**` and `[links](/path/)`. To add a page, add a new key (the URL slug) to one of those files.

## Before launch

- `lib/site.ts` → `bookingUrl`: set the real Momence booking link.
- Contact form (`components/contact/ContactForm.tsx`) opens the visitor's email app. Connect a form service if you want submissions delivered directly.
- Blog posts still link to the WordPress URLs. Migrate the posts, or keep WordPress serving them, before switching the domain.
