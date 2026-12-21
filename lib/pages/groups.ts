import { img } from "../images";
import type { PageData } from "./types";
import { CALL, emailCta } from "./shared";

const toolLinks = [
  "[Sauna](/sauna/)",
  "[Cold plunge](/cold-plunge/)",
  "[Red light](/red-light-therapy/)",
  "[Compression](/compression-therapy/)",
  "[Massage and recovery tools](/massage/)",
  "[PEMF and mobility tools](/much-more/)",
];

export const groupPages: Record<string, PageData> = {
  "corporate-wellness": {
    meta: {
      title: "Corporate Wellness Plans in South Jordan | Kuul Club",
      description: "Corporate wellness plans at Kuul Recovery Club in South Jordan: named memberships from $45 per employee, shared company visits, and private team events.",
      image: img.corporate,
    },
    hero: {
      eyebrow: "Group options",
      title: "Corporate Wellness in South Jordan",
      intro: "Give your team a place to recover between shifts and recharge after demanding days — with 20+ recovery tools in one visit.",
      cta: { ...emailCta("Email to Schedule a Tour", "Corporate Wellness Tour"), note: "Or call [385-275-8198](tel:+13852758198) to schedule a corporate tour." },
      secondary: { label: "See Plans & Pricing", href: "#corporate-plans" },
      image: img.corporate,
      imageAlt: "Recovery equipment at Kuul Recovery Club in South Jordan",
    },
    blocks: [
      {
        type: "cards",
        title: "Why Kuul for Your Team?",
        intro: "Help your team recharge and come back ready to work.",
        items: [
          { title: "Recover Between Shifts", body: "A quick sauna round or cold plunge helps physically demanding teams bounce back before the next shift." },
          { title: "Reset After a Demanding Day", body: "Give desk-bound and high-stress teams a way to unwind, move, and clear their heads." },
          { title: "Fit Recovery Into Real Schedules", body: "We’re open early mornings, evenings, and weekends, and there’s no time limit on visits." },
        ],
      },
      {
        type: "tiers",
        id: "corporate-plans",
        title: "Corporate Wellness Plans",
        intro: "Choose a plan based on who you want to cover and your budget.",
        items: [
          {
            title: "Named Memberships",
            price: "From $45",
            detail: "per employee / month",
            body: "Sponsor two visits per month for each enrolled employee. Five-employee minimum, with higher-access options available.\n\n**Starting budget:** $225/month for five employees at the starting rate.",
          },
          {
            title: "Shared Company Access",
            price: "$300",
            detail: "/ month for 10 visits",
            body: "A monthly pool of visits your team can share. Larger packages are available by quote.",
          },
          {
            title: "Shared-Cost Memberships",
            price: "Your call",
            detail: "set your contribution",
            body: "Your company covers part of each employee’s regular membership, and the employee pays the rest.\n\n**Example:** Contributing $50 each for five employees costs your company $250/month.",
          },
        ],
        cta: emailCta("Ask About Corporate Plans", "Corporate Wellness Inquiry"),
        secondary: CALL,
      },
      {
        type: "gallery",
        title: "Where your team will recover",
        images: [
          { src: img.lounge, alt: "Guests relaxing in Kuul’s recovery lounge", caption: "The recovery lounge." },
          { src: img.plungeGuests, alt: "Guests using the cold plunge tubs together", caption: "Cold plunge." },
          { src: img.saunaFriends, alt: "Two guests talking in the traditional sauna", caption: "Traditional sauna." },
        ],
      },
      {
        type: "list",
        title: "What Your Team Can Try",
        intro: "A quick sauna round or a full session with a mix of tools — our staff will help everyone find a good starting point.",
        items: toolLinks,
      },
      {
        type: "prose",
        title: "Private Corporate Events",
        image: img.saunaGroup,
        alt: "A group relaxing together in Kuul’s traditional sauna",
        body: [
          "Want the whole club for your team? Book a private buyout for a team-building event, offsite, or end-of-quarter celebration.",
          "Buyouts also work well for client appreciation events, new-hire welcomes, and leadership retreats.",
        ],
        cta: { label: "Explore Private Buyouts", href: "/private-buyouts/" },
      },
      {
        type: "cta",
        title: "See What Your Team Would Get",
        body: "Business owners and HR leads can come in for a complimentary visit to try the space before choosing a plan.",
        cta: emailCta("Email to Schedule a Tour", "Corporate Wellness Inquiry"),
        secondary: CALL,
      },
    ],
  },

  "private-buyouts": {
    meta: {
      title: "Private Recovery Events in South Jordan | Kuul Club",
      description: "Book Kuul Recovery Club for a private group event in South Jordan. Up to 10 people from $200/hour, 11–30 people from $300/hour.",
      image: img.saunaHero,
    },
    hero: {
      eyebrow: "Group options",
      title: "Private Buyouts at Kuul",
      intro: "Book the club for your company, team, friends, or studio and enjoy every recovery tool with just your group.",
      cta: emailCta("Email to Book Your Event", "Private Buyout Inquiry"),
      secondary: CALL,
      image: img.saunaHero,
      imageAlt: "A group relaxing together in Kuul Recovery Club’s traditional sauna",
    },
    blocks: [
      {
        type: "cards",
        title: "Bring Your Group",
        items: [
          { title: "Companies & Work Teams", body: "Team building, offsites, and celebrations." },
          { title: "Sports Teams & Clubs", body: "Recover together after a game, meet, or tournament." },
          { title: "Parties & Celebrations", body: "Birthdays, bachelor and bachelorette parties, and get-togethers." },
          { title: "Yoga & Fitness Groups", body: "Add a recovery session to your next class or retreat." },
          { title: "Gyms & Training Groups", body: "Reward your members or training crew with a private session." },
          { title: "Community Groups", body: "Clubs, churches, and community organizations are welcome." },
        ],
      },
      {
        type: "gallery",
        title: "The whole club, just your group",
        images: [
          { src: img.plungeGroup, alt: "A group getting ready to use the cold plunge tubs", caption: "Four cold plunge tubs." },
          { src: img.massageLounge, alt: "Guests relaxing in the massage chair lounge", caption: "The recovery lounge." },
          { src: img.redLightMan, alt: "A guest in one of Kuul’s red light rooms", caption: "Private red light rooms." },
        ],
      },
      {
        type: "tiers",
        title: "Private Buyout Pricing",
        intro: "We recommend booking **90–120 minutes** so everyone has time to rotate through the tools.",
        items: [
          { title: "Up to 10 People", price: "$200", detail: "/ hour", body: "90 minutes for $300 · 2 hours for $400" },
          { title: "11–30 People", price: "$300", detail: "/ hour", body: "90 minutes for $450 · 2 hours for $600" },
        ],
      },
      {
        type: "list",
        title: "After-Hours Availability",
        items: [
          "**Evenings:** 9–11 p.m.",
          "**Saturday mornings:** 8–10 a.m.",
          "**Sunday mornings:** 8–10 a.m.",
          "**Sunday afternoons:** 2–4 p.m.",
        ],
        outro: "**Advance payment is required to reserve your time.** We’ll confirm availability and send payment details when you book.",
      },
      {
        type: "steps",
        title: "How a Buyout Works",
        items: [
          "**Tell us what you’re planning.** Share your group size, the occasion, and a few dates that work.",
          "**Reserve your time.** We’ll confirm availability and send payment details.",
          "**Let everyone choose their pace.** Our team will give your group a tour, then everyone can use the tools they like.",
        ],
      },
      {
        type: "cta",
        title: "Plan Your Private Event",
        body: "Tell us your group size, the occasion, and the dates you have in mind.",
        cta: emailCta("Email to Book Your Event", "Private Buyout Inquiry"),
        secondary: CALL,
      },
    ],
  },

  "team-memberships": {
    meta: {
      title: "Sports Team Recovery in South Jordan | Kuul Club",
      description: "Team recovery memberships for high school, college, and pro teams in South Jordan. Cold plunge, compression boots, red light, and 20+ tools per visit.",
      image: img.teamAthlete,
    },
    hero: {
      eyebrow: "Team Recovery Memberships in South Jordan",
      title: "Recover Like a Pro.",
      intro: "Give your athletes top-of-the-line recovery: 20+ tools per visit, including cold plunges, compression boots, and red light therapy.",
      cta: emailCta("Email to Set Up a Team Membership", "Team Membership Inquiry"),
      secondary: CALL,
      image: img.teamAthlete,
      imageAlt: "Athlete standing in a cold plunge under the blue Kuul sign",
    },
    blocks: [
      {
        type: "cards",
        title: "Inspired by Division I, NFL, and NBA Recovery Rooms",
        intro: "Our founder studied the recovery rooms used by top college and pro programs, then built Kuul to bring that standard to every athlete.",
        items: [
          { title: "High School Teams", body: "Help young athletes recover well and build good habits early." },
          { title: "College Programs", body: "Give your roster pro-level recovery between practices and competitions." },
          { title: "Pro Teams", body: "A full recovery facility for your athletes — without building your own." },
        ],
      },
      {
        type: "prose",
        title: "Build a Plan Around Your Roster",
        image: img.plungeGroup,
        alt: "Athletes using the cold plunge tubs together at Kuul",
        body: [
          "Tell us your sport, roster size, age group, and how often you’d like to come in. We’ll put together a plan and quote for your team.",
          "Want the whole club to yourselves after a big game? [Explore private buyouts](/private-buyouts/).",
        ],
      },
      {
        type: "list",
        title: "Elite Recovery Tools, All in One Visit",
        items: [
          "[Cold plunge](/cold-plunge/)",
          "[Sauna](/sauna/)",
          "[Red light](/red-light-therapy/)",
          "[Compression boots](/compression-therapy/)",
          "[Massage and recovery tools](/massage/)",
          "[PEMF and mobility tools](/much-more/)",
        ],
        outro: "[Explore athletic recovery at Kuul](/athletic-recovery/)",
      },
      {
        type: "cta",
        title: "Coaches, Let’s Talk About Your Team",
        body: "Share your roster size and when you’d like to start, and we’ll take it from there.",
        cta: emailCta("Email to Set Up a Team Membership", "Team Membership Inquiry"),
        secondary: CALL,
      },
    ],
  },
};
