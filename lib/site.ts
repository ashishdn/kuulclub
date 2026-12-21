import { img } from "./images";

export const site = {
  name: "Kuul Club",
  url: "https://kuulclub.com",
  // TODO: apnar Momence booking link din
  bookingUrl: "https://kuulclub.com/schedule/",
  phone: "385-275-8198",
  phoneHref: "tel:+13852758198",
  email: "info@kuulclub.com",
  address: ["11224 S Redwood Rd, Unit 201", "South Jordan, UT 84095"],
  mapsUrl: "https://maps.app.goo.gl/6ZsyU2DBZtyVqXwc6",
  mapsEmbed: "https://www.google.com/maps?q=Kuul+Recovery+Club,+11224+S+Redwood+Rd,+South+Jordan,+UT+84095&output=embed",
  hours: [
    ["Mon–Fri", "6 AM–9 PM"],
    ["Saturday", "10 AM–9 PM"],
    ["Sunday", "10 AM–2 PM"],
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/kuulclub/" },
    { label: "TikTok", href: "https://www.tiktok.com/@kuulrecoveryclub" },
    { label: "Yelp", href: "https://www.yelp.com/biz/kuul-club-south-jordan" },
  ],
  promoNote: "First-time local guests pay $20 for an All-Inclusive Recovery Session with code **TRYKUUL**.",
};

export const mailto = (subject?: string) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export type NavItem = { label: string; href: string; image?: string };

export const services: NavItem[] = [
  { label: "Cold Plunge", href: "/cold-plunge/", image: img.fourPlunges },
  { label: "Sauna", href: "/sauna/", image: img.traditionalSauna },
  { label: "Contrast Therapy", href: "/contrast-therapy/", image: img.plungeRoom },
  { label: "Red Light Therapy", href: "/red-light-therapy/", image: img.redLightRoom },
  { label: "Hyperbaric Chamber", href: "/hbot-hyperbaric-oxygen-therapy/", image: img.hbotChamber },
  { label: "Compression Therapy", href: "/compression-therapy/", image: img.compressionLounge },
  { label: "Massage", href: "/massage/", image: img.massageChairs },
  { label: "More Services", href: "/much-more/", image: img.pemfMat },
];

export const benefits: NavItem[] = [
  { label: "Athletic Recovery", href: "/athletic-recovery/" },
  { label: "Longevity & Biohacking", href: "/longevity-and-biohacking/" },
  { label: "Chronic Pain/Inflammation", href: "/inflammation-pain-relief/" },
  { label: "Stress and Sleep", href: "/stress-and-sleep/" },
];

export const mainNav: NavItem[] = [
  { label: "What to Expect", href: "/what-to-expect/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact", href: "/contact/" },
];

export const quickLinks: NavItem[] = [
  { label: "About Our Founder", href: "/founders-story/" },
  { label: "What to Expect", href: "/what-to-expect/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact", href: "/contact/" },
  { label: "Blog", href: "/blog/" },
  { label: "Peptide Program", href: "https://kuul.beyondww.com/?affid=143" },
];
