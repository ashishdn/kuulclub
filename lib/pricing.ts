import { img } from "./images";

export type Plan = {
  name: string; price: string; period?: string; access?: string;
  headline: string; desc?: string; features: string[]; href: string;
};

const M = "https://momence.com/Kuul-Recovery-Club/membership";

export const included = [
  "Explore 20+ recovery tools at your own pace, with no time limit on each visit.",
  "Bring one first-time guest with you on every visit",
  "No sign-up fees, cancellation fees, or long-term commitments",
];

export const memberships: Plan[] = [
  { name: "Core", price: "$99", period: "/ month", headline: "4 recovery visits per month", desc: "A good fit if you visit about once a week.",
    features: ["2 hyperbaric chamber sessions per month", "Roll over up to 4 unused visits to the next month"], href: `${M}/Core-Membership/927955` },
  { name: "Performance", price: "$159", period: "/ month", headline: "8 recovery visits per month", desc: "Twice-a-week option",
    features: ["4 hyperbaric chamber sessions per month", "Roll over up to 8 unused visits to the next month"], href: `${M}/Performance-Membership/927956` },
  { name: "Elite Unlimited", price: "$249", period: "/ month", headline: "Unlimited visits", desc: "For frequent visits on your own schedule.",
    features: ["10 hyperbaric chamber sessions per month", "Visit during regular club hours"], href: `${M}/Elite-Unlimited-Membership/682184` },
];

export const specialMemberships: Plan[] = [
  { name: "Rise Unlimited", price: "$129", period: "/ month", access: "Mon–Fri check-in **6–10 AM**", headline: "Unlimited weekday visits",
    desc: "For early-morning recovery before work or training.", features: ["1 hyperbaric chamber session per week"], href: `${M}/Rise-Unlimited-Morning-Membership/727678` },
  { name: "Daylight Unlimited", price: "$129", period: "/ month", access: "Mon–Fri check-in **11 AM–3 PM**", headline: "Unlimited weekday visits",
    desc: "For lunch breaks or early-afternoon recovery.", features: ["1 hyperbaric chamber session per week"], href: `${M}/Daylight-Unlimited-Membership/831816` },
  { name: "HBOT Pro Unlimited", price: "$399", period: "/ month", headline: "Unlimited visits",
    desc: "For members who want hyperbaric sessions as a regular part of their routine.",
    features: ["Unlimited hyperbaric chamber sessions", "Visit during regular club hours"], href: `${M}/HBOT-Pro-Unlimited/727695` },
];

export const punchCards: Plan[] = [
  { name: "5-Visit Punch Card", price: "$160", headline: "5 prepaid recovery visits",
    features: ["Use your visits within 5 months of purchase", "Hyperbaric chamber (HBOT) access is excluded"], href: `${M}/5-Visit-Punch-Card/688929` },
  { name: "10-Visit Punch Card", price: "$300", headline: "10 prepaid recovery visits",
    features: ["Use your visits within 10 months of purchase", "Hyperbaric chamber (HBOT) access is excluded"], href: `${M}/10-Visit-Punch-Card/688915` },
];

export const singleSessionGiftUrl = `${M}/All-Inclusive-Recovery-Session/683238`;

export const groupOptions = [
  { label: "Corporate Wellness", href: "/corporate-wellness/", image: img.corporate, desc: "Plans from $45 per employee" },
  { label: "Private Buyouts", href: "/private-buyouts/", image: img.saunaHero, desc: "The whole club for your group" },
  { label: "Team Memberships", href: "/team-memberships/", image: img.teamAthlete, desc: "Pro-level recovery for your roster" },
];
