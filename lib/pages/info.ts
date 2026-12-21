import { img } from "../images";
import type { PageData } from "./types";
import { BOOK, MEMBERSHIP } from "./shared";

export const infoPages: Record<string, PageData> = {
  "what-to-expect": {
    meta: {
      title: "What to Expect at Your First Visit | Kuul Club",
      description: "Prepare for your first visit to Kuul Club. Learn what to bring, what to wear, and how our recovery sessions work.",
    },
    hero: {
      eyebrow: "What to Expect",
      title: "Preparing for your First Visit",
      cta: { label: "Book a Recovery Session", href: BOOK, note: "New to Kuul? Use promo code **TRYKUUL** for 50% off your first session" },
      image: img.frontDesk,
      imageAlt: "The front desk and Kuul sign at Kuul Recovery Club",
    },
    blocks: [
      {
        type: "gallery",
        title: "A look inside the club",
        images: [
          { src: img.lounge, alt: "Guests relaxing in the recovery lounge at Kuul", caption: "The recovery lounge." },
          { src: img.plungeGuests, alt: "Guests in the cold plunge tubs at Kuul", caption: "Four cold plunge tubs." },
          { src: img.saunaFriends, alt: "Two guests in Kuul’s traditional sauna", caption: "Traditional sauna." },
        ],
      },
      {
        type: "cards",
        title: "What to Expect on Your First Visit",
        items: [
          { title: "How to Prepare", body: "Arrive well-hydrated to get the most out of the sauna and plunge. Please bring a swimsuit for the water and heat zones, and comfortable athletic wear if you plan on using the dry recovery tools." },
          { title: "Quick Orientation", body: "We’ll spend a few minutes at the start to understand your goals. We’ll give you a full tour, show you exactly how to operate the equipment, and help you \"stack\" the right modalities for your session." },
          { title: "Lab Amenities", body: "We have everything you need to transition back to your day. Our facility includes private lockers, fresh towels, dedicated changing rooms, and high-flow water bottle filling stations to keep you hydrated." },
          { title: "Your Recovery Time", body: "Once you're in, the Lab is yours to explore. You have full access to all recovery modalities with no strict time limits. Most guests find that 60–90 minutes is the \"sweet spot\" for a full first-time experience." },
          { title: "The Post-Session Reset", body: "Expect to leave feeling \"recalibrated.\" Whether it’s the mental clarity from the cold or the physical lightness from the massage chairs, most people feel the peak effects about 30 minutes after they finish." },
          { title: "No-Pressure Exploration", body: "Our goal is to help you find a routine that works. After your session, we can chat about our membership options, but there’s never any pressure—we want you to experience the results for yourself first." },
        ],
      },
      {
        type: "faq",
        items: [
          { q: "Do I need an appointment?", a: "We do take walk-ins but recommend scheduling your first visit so we know you are coming and are prepared to help you get the most out of your visit. First-time guests can try HBOT once without a membership. Call [385-275-8198](tel:+13852758198) ahead to schedule your chamber session. If you arrive without an HBOT reservation, ask staff about availability. After your first visit, HBOT is available through Kuul memberships." },
          { q: "Can I use multiple tools in one visit?", a: "Yes. In fact, we encourage it. Our space is designed for you to “stack” different therapies—like Heat, Cold, and Compression—to get the best results for your body." },
          { q: "What if I don't know how to use something?", a: "Don’t worry. Our team is always on the floor to help. If you forget how to start a massage chair or want a tip on using the sauna scrapers, just ask." },
          { q: "Is there a specific order I should follow?", a: "It is a “Choose your own Adventure” and there is not always a best sequence, however based on your goals our team can make some recommendations for you." },
        ],
      },
      {
        type: "prose",
        title: "Your First Steps at Kuul",
        image: img.plungeGroup,
        alt: "Guests getting ready to use the cold plunge tubs at Kuul",
        body: [
          "When you arrive at KUUL, one of our expert Recovery Coaches will greet you and guide you through a quick tour of the space. They’ll take time to understand your goals—whether it's optimizing athletic performance, reducing stress, or enhancing overall well-being—and recommend a personalized recovery plan tailored to your needs. You'll gain confidence in how each modality works, ensuring you get the most from your session.",
          "Once your tour and personalized planning are complete, the space is entirely yours. We pride ourselves on offering Recovery without limits—you are free to use any and all of our 20+ modalities with no time limit on your session. You set the pace and control your recovery.",
          "We gladly welcome walk-ins for first-time visits and tours, but we recommend scheduling your first session in advance so we can be fully prepared to give you the best experience possible.",
          "After your first visit, you’re free to drop in anytime and create your own routine at your own pace. Recovery Coaches will always be nearby if you have questions or need guidance.",
        ],
      },
      {
        type: "prose",
        title: "What to Wear/Bring",
        image: img.showerRinse,
        alt: "A guest rinsing off at the shower beside the cold plunges",
        body: ["For optimal comfort, most members prefer athletic wear. If you plan to use our saunas or cold plunge, remember to bring a swimsuit (or clothing you're comfortable getting wet in). We also recommend a change of clothes if your session involves sweating or soaking. While optional, a water bottle and headphones can enhance your personal recovery experience. Rest assured, we've got the essentials covered: fresh towels, private showers, and lockers are all available on-site. Just arrive ready to reset and rejuvenate"],
      },
      {
        type: "prose",
        title: "Results",
        image: img.plungeLaugh,
        alt: "A guest laughing in a cold plunge tub at Kuul",
        body: [
          "After just one visit to Kuul, expect to feel refreshed, recharged, and mentally sharper. Many of our members report immediate benefits like reduced tension, improved sleep quality, and an elevated mood.",
          "However, the true transformation unfolds with consistent engagement. Over time, you'll experience a profound upgrade in your body's performance and resilience, including faster recovery, significantly reduced inflammation, enhanced circulation, deeper and more restorative sleep, superior stress management, and a noticeable improvement in overall physical and mental output—day in and day out.",
        ],
      },
      {
        type: "cta",
        title: "Your Recovery Journey Continues.",
        body: "Loved your first visit? Our Recovery Coaches can help you explore the flexible membership options that fit your lifestyle and recovery goals. Whether you're looking for consistent access or occasional boosts, we have a plan for you.",
        cta: MEMBERSHIP,
      },
    ],
  },

  "founders-story": {
    meta: {
      title: "Meet Brig, Founder of Kuul Club | Kuul Recovery Club",
      description: "Meet Brig, founder of Kuul Recovery Club in South Jordan, and learn why he brought 20+ recovery tools together under one roof.",
      image: img.founder,
    },
    hero: {
      eyebrow: "Our story",
      title: "Meet Brig, Founder of Kuul Club",
      intro: "Hi, I’m Brig, founder of Kuul Recovery Club.",
      image: img.founder,
      imageAlt: "Brig, founder of Kuul Recovery Club",
    },
    blocks: [
      {
        type: "prose",
        eyebrow: "Where it started",
        title: "From marketing to triathlons",
        image: img.building,
        alt: "The Kuul Recovery Club building in South Jordan",
        body: [
          "My background is in B2B marketing. In 2018 I started training for triathlons, and like a lot of endurance athletes, I quickly learned that how you recover matters just as much as how you train.",
          "Between training and raising five kids, I started visiting different recovery spots — one place for a cold plunge, another for compression, another for red light.",
        ],
      },
      {
        type: "prose",
        eyebrow: "The idea",
        title: "Why isn’t there one place that has all of this?",
        image: img.lounge,
        alt: "Guests relaxing in Kuul’s recovery lounge",
        body: [
          "That question turned into Kuul. Kuul brings together more than 20 recovery tools under one roof, so you can get everything you need in a single visit, on your own schedule.",
          "Our mission is simple: elite-level recovery shouldn’t be just for the pros. It should be available to everyone who wants to feel better, move better, and keep doing what they love.",
        ],
      },
      {
        type: "cta",
        title: "Come say hi.",
        body: "Stop by for your first visit and see what we’ve built for South Jordan.",
        cta: { label: "Book Your $20 First Visit", href: BOOK },
        secondary: { label: "Connect on LinkedIn", href: "https://www.linkedin.com/in/brig-arnold-750085180" },
      },
    ],
  },
};
