import { img } from "../images";
import { site } from "../site";
import type { PageData } from "./types";
import { BOOK, BOOK_ALL_IN, BOOK_CTA, CALL, CONTACT, MEMBERSHIP, PROMO } from "./shared";

export const servicePages: Record<string, PageData> = {
  "cold-plunge": {
    meta: {
      title: "Cold Plunge in South Jordan, UT | Kuul Club",
      description: "Try four cold plunge tubs set to 52°F, 48°F, 43°F, and 37°F at Kuul Recovery Club in South Jordan. Pair your plunge with sauna in one visit.",
      image: img.plungeSign,
    },
    hero: {
      eyebrow: "Services",
      title: "Cold Plunge South Jordan",
      intro: "Choose from four cold plunge tubs at Kuul Recovery Club in South Jordan, Utah. Use the sauna in the same visit. Walk-ins are welcome, and there’s no time limit during open hours.",
      cta: BOOK_CTA,
      image: img.plungeSign,
      imageAlt: "A guest in a cold plunge beneath the Kuul sign",
    },
    blocks: [
      {
        type: "gallery",
        title: "Four cold plunges, four temperature settings",
        intro: "Our four tubs are set to **52°F, 48°F, 43°F, and 37°F**. Water temperatures can fluctuate slightly during the day.",
        images: [
          { src: img.fourPlunges, alt: "Four cold plunge tubs beneath the Kuul sign in South Jordan", caption: "Four tubs with different temperature settings." },
          { src: img.plungeRoom, alt: "Two guests beside the cold plunge tubs under Kuul’s blue accent lights", caption: "Inside Kuul’s low-light plunge room." },
          { src: img.plungeTub, alt: "A guest in a cold plunge tub under blue lighting", caption: "A closer look at one of the plunge tubs." },
        ],
        after: "You can pair your cold plunge with a [traditional or infrared sauna](/sauna/) during the same visit.",
        cta: BOOK_ALL_IN,
      },
      {
        type: "steps",
        title: "What to Expect on Your First Visit",
        items: [
          "**Check in at the front desk.** Book ahead or walk in during open hours. Our team can show you around.",
          "**Pick your plunge.** Choose from four tubs set to 52°F, 48°F, 43°F, and 37°F.",
          "**Recover at your own pace.** Use the traditional or infrared sauna, red light, compression, or massage during the same visit. There’s no time limit during open hours.",
        ],
        cta: BOOK_CTA,
        after: "Want to pair sauna and cold plunge? [Explore contrast therapy at Kuul](/contrast-therapy/).",
      },
      {
        type: "prose",
        eyebrow: "Understanding the Experience",
        title: "What Is A Cold Plunge?",
        image: img.plungeRelax,
        alt: "A guest relaxing in a cold plunge tub at Kuul",
        body: [
          "A cold plunge is sometimes referred to as an \"ice bath.\" It's a form of cold water immersion where your body is submerged in chilled water (typically between 40 to 55 degrees) for a short time period. It's been used for decades by high-performance athletes and individuals who undergo intense training regimens.",
          "When you cold plunge at Kuul, you're stepping into a calming, therapeutic space built to help your body reset. As you dip your body in the cold water, it's a direct challenge to your system that triggers a powerful \"fight or flight\" response. This controlled stress is actually a benefit to your body, stimulating beneficial physiological changes.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Consistency Is Key",
        title: "How Often Should You Cold Plunge?",
        intro: "Like other recovery therapies, consistency is key to get the most out of each session.",
        items: [
          { title: "Time", body: "1–3 minutes per session is ideal. Experienced users can gradually work up to longer plunges." },
          { title: "Frequency", body: "For optimal recovery benefits, aim for cold plunge sessions 3–5 times per week." },
        ],
      },
      {
        type: "list",
        eyebrow: "Get Started Right",
        title: "Best Practices For Your Cold Plunge In South Jordan",
        items: [
          "Start slow by soaking one to two minutes. It's fine at the beginning. Eventually, you'll get the body used to longer times.",
          "Control your breathing with slow, intentional breaths to relax the nervous system.",
          "Avoid taking a hot shower afterward to maximize an ice bath benefit.",
          "Consider incorporating other recovery techniques at Kuul Recovery Club for well-rounded experiences.",
        ],
      },
      {
        type: "cta",
        body: "If you want to take your recovery to the next level, consider a cold plunge in South Jordan. Learn more about our Kuul Recovery Club today!",
        cta: MEMBERSHIP,
      },
    ],
  },

  sauna: {
    meta: {
      title: "Traditional & Infrared Sauna in South Jordan | Kuul",
      description: "Visit Kuul Recovery Club in South Jordan, Utah, for traditional and infrared sauna. Pair either with cold plunge and other recovery services in one visit.",
      image: img.saunaHero,
    },
    hero: {
      eyebrow: "Services",
      title: "Sauna South Jordan at Kuul Recovery Club",
      intro: "Visit Kuul Recovery Club in South Jordan, Utah, for traditional and infrared sauna. Pair either sauna with a [cold plunge](/cold-plunge/), red light, compression, or massage during the same visit.",
      cta: BOOK_CTA,
      image: img.saunaHero,
      imageAlt: "Sauna at Kuul Recovery Club",
    },
    blocks: [
      {
        type: "prose",
        title: "Traditional And Infrared Saunas",
        image: img.saunaFriends,
        alt: "Guests talking together in Kuul’s traditional sauna",
        body: ["We have different options available to you here, with traditional and infrared saunas. Each one has specific advantages depending on your goals. Compare the options below to see which one works best for you."],
      },
      {
        type: "split",
        items: [
          {
            title: "Traditional Saunas",
            body: "A traditional sauna uses heated air and steam to raise the room temperature and warm your body from the outside in. As a result, the intense heat makes you sweat quickly, helping the body to detoxify while promoting relaxation. Most guests find traditional saunas ideal for short, powerful sessions.",
            label: "Recommended Use:",
            meta: ["Time: 10–20 minutes", "Frequency: 3–5 times per week or as desired"],
          },
          {
            title: "Infrared Saunas",
            body: "An infrared sauna uses infrared light that penetrates the body, warming you from the inside out. There is a lower ambient temperature that allows you to stay comfortable for a longer time, which helps muscle recovery after a grueling workout. Infrared sessions are especially effective post-workout or for chronic soreness.",
            label: "Recommended Use:",
            meta: ["Time: 20–40 minutes", "Frequency: 3–5 times per week or as desired"],
          },
        ],
      },
      {
        type: "gallery",
        title: "See Kuul’s traditional and infrared saunas",
        intro: "Choose the spacious traditional sauna or the smaller infrared cabin at Kuul Recovery Club in South Jordan.",
        images: [
          { src: img.traditionalSauna, alt: "Wood benches and heater inside Kuul’s traditional sauna in South Jordan", caption: "Traditional sauna — a spacious room with wraparound benches." },
          { src: img.infraredSauna, alt: "Wooden infrared sauna cabin at Kuul Recovery Club", caption: "Infrared sauna — a smaller cabin with infrared panels." },
        ],
        after: "Want to alternate heat and cold? [See how contrast therapy works at Kuul](/contrast-therapy/).",
        cta: BOOK_ALL_IN,
      },
      {
        type: "cards",
        title: "Benefits Of Sauna",
        intro: "There is evidence that suggests the physical and mental benefits of Sauna.",
        items: [
          { title: "Reduced Inflammation", body: "Cold temperatures help calm inflamed tissues, easing soreness and supporting faster recovery after workouts or daily strain." },
          { title: "Muscle Relief", body: "The cold temperatures provide a soothing feeling on sore muscles and reduces the likelihood of body aches." },
          { title: "Improved Circulation", body: "There's a natural boost in blood flow when the blood vessels constrict and reopen." },
          { title: "Increased Energy", body: "Many people report feeling alert, refreshed, and energized immediately after a session." },
          { title: "Stronger Immune Function", body: "Regular cold exposure has been shown to support immune health." },
          { title: "Mental Clarity", body: "When the body is immersed in cold water, there's a natural response to breathe deeper, which calms the mind." },
        ],
      },
      {
        type: "list",
        title: "Why Sauna Use Is A Game-Changer For Post-Workout Recovery",
        intro: "Traditional and infrared saunas have a myriad of benefits, including the following:",
        items: [
          "Detoxification and elimination of toxins through sweat",
          "Improved circulation for faster muscle recovery",
          "Reduced muscle and joint soreness",
          "Stress relief and enhanced relaxation",
          "Immune system support",
          "Healthier, glowing skin",
          "Improved sleep quality",
          "Boosted metabolism and cardiovascular support",
        ],
        outro: "Whether you’re new to working out or have advanced fitness goals, our sauna in South Jordan is an excellent addition to your routine.",
      },
      {
        type: "prose",
        title: "Best Practices For Sauna Use",
        image: img.infraredGuest,
        alt: "A guest relaxing in Kuul’s infrared sauna cabin",
        body: ["As part of your overall health and wellness routine, a sauna can be maximized by following some simple steps. First, it’s important to hydrate well before and following a session to ensure you are replacing lost fluids. Next, try to avoid eating a heavy meal immediately before or after your session. These best practices will help you get the most out of your experience at Kuul Recovery Club."],
      },
      {
        type: "cta",
        title: "Choose Kuul Recovery Club For Sauna South Jordan Services",
        body: "Are you ready to invest in your recovery with the premier destination serving the South Jordan, Utah area? We have modern facilities and a lineup of advanced recovery treatments designed for you to perform your best? Choose from different membership options that meet your budget and lifestyle needs today. Recover faster, feel better, and perform stronger. Don’t hesitate to contact us with any questions!",
        cta: MEMBERSHIP,
      },
    ],
  },

  "contrast-therapy": {
    meta: {
      title: "Contrast Therapy in South Jordan, UT | Kuul Club",
      description: "Alternate between sauna and cold plunge in one visit at Kuul Recovery Club in South Jordan. Traditional and infrared saunas, four plunge tubs, no time limit.",
      image: img.hero,
    },
    hero: {
      eyebrow: "Services",
      title: "Contrast Therapy in South Jordan, UT",
      intro: "Switch between the sauna and cold plunge in one visit. Start with heat or start with cold, take breaks when you want, and set your own pace.",
      cta: BOOK_CTA,
      image: img.hero,
      imageAlt: "Two guests cold plunging under blue lighting at Kuul Recovery Club",
    },
    blocks: [
      {
        type: "media",
        eyebrow: "Heat",
        title: "Traditional and infrared saunas",
        image: img.traditionalSauna,
        alt: "Wood benches and heater inside Kuul’s traditional sauna",
        body: [
          "Choose the traditional sauna or the infrared cabin. The traditional sauna is set to **194°F**, and some spots in the room can run above 200°F.",
          "Prefer gentler heat? The infrared sauna runs at a lower air temperature, so you can stay in longer. [Compare our saunas](/sauna/).",
        ],
      },
      {
        type: "media",
        eyebrow: "Cold",
        title: "Four cold plunge tubs",
        image: img.fourPlunges,
        alt: "Four cold plunge tubs beneath the Kuul sign",
        reverse: true,
        body: [
          "Our tubs are set to **52°F, 48°F, 43°F, and 37°F**. Water temperatures can fluctuate slightly during the day.",
          "Not sure where to start? Our team will show you the tubs and help you choose a starting point. [More about cold plunge](/cold-plunge/).",
        ],
        after: "Take a break or switch again whenever you like. You can add red light or compression to the same visit.",
      },
      {
        type: "cards",
        title: "What to expect at Kuul",
        items: [
          { title: "Your pace, your way", body: "Come on your own or bring a friend. Go at your own pace, and ask our team any time you want help building a routine." },
          { title: "Shared, co-ed space", body: "The saunas and recovery area are shared. Towels and showers are available." },
          { title: "Everything included", body: "The All-Inclusive Recovery Session covers sauna, cold plunge, red light, compression, and our other tools. Hyperbaric chamber access is included on your first visit; after that it requires a membership." },
          { title: "No clock", body: "There’s no time limit during open hours. Stay as long as you need." },
        ],
      },
      {
        type: "cta",
        title: "Plan your visit",
        body: "A session is $40. First-time local guests pay $20 for an All-Inclusive Recovery Session with code **TRYKUUL**. Walk-ins are welcome.",
        cta: { label: "Book a Recovery Session", href: BOOK },
        secondary: { label: "See what to expect on your first visit", href: "/what-to-expect/" },
      },
    ],
  },

  "red-light-therapy": {
    meta: {
      title: "Red Light Therapy in South Jordan, UT | Kuul Club",
      description: "Two private red light rooms with full-body panels and eight wavelengths at Kuul Recovery Club in South Jordan. Included in every All-Inclusive Recovery Session.",
      image: img.redLightRoom,
    },
    hero: {
      eyebrow: "Services",
      title: "Red Light Therapy in South Jordan, UT",
      intro: "Dealing with joint pain or stiffness after a workout? Add red light therapy to your visit to support recovery and energy between training days.",
      cta: BOOK_CTA,
      image: img.redLightRoom,
      imageAlt: "Red light therapy panels in use at Kuul Recovery Club in South Jordan",
    },
    blocks: [
      {
        type: "prose",
        eyebrow: "The basics",
        title: "What is Red Light Therapy?",
        image: img.redLightWoman2,
        alt: "A guest standing between full-body red light panels",
        body: [
          "Red light therapy (also called photobiomodulation) uses low-level red and near-infrared light. Your cells absorb that light, which is linked to increased cellular energy (ATP) and the body’s natural repair processes.",
          "It’s non-invasive and uses no UV light. A session simply means standing or sitting in front of the panels and relaxing.",
        ],
      },
      {
        type: "cards",
        title: "What to expect in Kuul’s red light rooms",
        items: [
          { title: "Two private rooms", body: "Each room has two full-body panels and a door that locks, so you can relax on your own." },
          { title: "Eight wavelengths", body: "480 nm blue, 630 and 660 nm red, and near-infrared at 810, 850, 940, 980, and 1060 nm." },
          { title: "Stand or sit", body: "One room has a vibration plate to stand on. The other has a stool." },
          { title: "Included and guided", body: "Red light is part of the All-Inclusive Recovery Session, and we’ll show you how the panels work on your first visit." },
        ],
        after: "In the same visit, you can use the [traditional or infrared sauna](/sauna/) or one of our [four cold plunge tubs](/cold-plunge/).",
        cta: BOOK_CTA,
      },
      {
        type: "list",
        title: "Benefits Of Red Light Therapy",
        intro: "Red light fits easily into a fitness routine and supports long-term health goals. Guests use it for:",
        items: [
          "Reduced inflammation in the joints",
          "Quicker recovery following strenuous workouts",
          "Improved skin texture and elasticity",
          "Enhanced collagen production for more youthful skin appearance",
          "Better sleep, relaxation, and overall mood",
          "Support for joint mobility and long-term tissue health",
        ],
        outro: "Our full-body panels deliver multiple deep-penetrating wavelengths in every session.",
      },
      {
        type: "gallery",
        title: "Full-body panels, private rooms",
        images: [
          { src: img.redLightMan, alt: "A guest standing between full-body red light panels at Kuul", caption: "Two full-body panels in every room." },
          { src: img.redLightWoman, alt: "A guest wearing eye protection during a red light session", caption: "Eye protection is provided." },
          { src: img.redLightProfile, alt: "A guest standing in front of a red light panel", caption: "Stand on the vibration plate or sit on the stool." },
        ],
      },
      {
        type: "prose",
        title: "How Often Should You Use Red Light Therapy?",
        image: img.redLightMan2,
        alt: "A guest during a red light therapy session at Kuul",
        body: [
          "Most guests do **10 to 20 minutes per session, at least three times a week**. Consistency matters more than any single session.",
          "Red light pairs well with [cold plunge](/cold-plunge/) and [HBOT](/hbot-hyperbaric-oxygen-therapy/). Ask our team and we’ll help you build a plan around your goals.",
        ],
      },
      {
        type: "faq",
        title: "Red Light Therapy FAQ",
        items: [
          { q: "Is red light therapy safe?", a: "Red light therapy is non-invasive, uses no harmful UV light, and is generally considered safe. If you have a specific medical concern, check with your healthcare provider first." },
          { q: "How long does a typical red light therapy session last?", a: "Most sessions last 10 to 20 minutes. Coming in consistently gives you the best results." },
          { q: "What does red light therapy feel like?", a: "It’s painless and relaxing. Most guests feel a gentle warmth from the panels." },
        ],
      },
      {
        type: "cta",
        title: "Experience red light therapy in South Jordan",
        body: "Our goal is simple: help you recover faster and feel your best. Make red light a regular part of your routine with a Kuul membership.",
        cta: MEMBERSHIP,
      },
    ],
  },

  "hbot-hyperbaric-oxygen-therapy": {
    meta: {
      title: "HBOT Hyperbaric Oxygen Therapy in South Jordan | Kuul Club",
      description: "Try the hyperbaric chamber at Kuul Recovery Club in South Jordan. Included on your first visit; ongoing HBOT access comes with Kuul memberships.",
    },
    hero: {
      eyebrow: "Services",
      title: "Oxygen Therapy HBOT South Jordan",
      intro: "First-time local guests can try the hyperbaric chamber as part of the $20 All-Inclusive Recovery Session with code **TRYKUUL**. After your first visit, chamber access requires a membership.",
      cta: {
        label: "Book a Recovery Session",
        href: BOOK,
        note: `For HBOT, call [${site.phone}](${site.phoneHref}) to schedule your first visit. For ongoing HBOT access, [view Kuul memberships](/pricing/).`,
      },
      image: img.hbotChamber,
      imageAlt: "Oxyrevo hyperbaric oxygen chamber at Kuul Recovery Club",
    },
    blocks: [
      {
        type: "prose",
        eyebrow: "The basics",
        title: "What Is Hyperbaric Oxygen Therapy?",
        body: [
          "Hyperbaric oxygen therapy (HBOT) is a non-invasive session where you breathe concentrated oxygen inside a pressurized chamber. The added pressure helps your body absorb more oxygen into the bloodstream, so it can reach areas that may not be getting enough.",
          "More oxygen to your tissues supports repair and recovery — one reason athletes and active adults make HBOT part of their routine.",
        ],
      },
      {
        type: "gallery",
        title: "Inside Kuul’s hyperbaric room",
        intro: "A private room with a soft-sided **1.5 ATA** chamber. Our team walks you through setup before every first session.",
        images: [
          { src: img.hbotRoom, alt: "Hyperbaric chamber and oxygen concentrator in Kuul’s private HBOT room", caption: "The hyperbaric room at Kuul." },
          { src: img.hbotBlue, alt: "Soft-sided blue hyperbaric chamber at Kuul Recovery Club", caption: "Soft-sided chamber, ready for your session." },
        ],
      },
      {
        type: "cards",
        title: "Benefits Of Hyperbaric Oxygen Therapy",
        intro: "There is evidence that suggests the physical and mental benefits of Hyperbaric Oxygen Therapy.",
        items: [
          { title: "Accelerated Healing", body: "Delivering more oxygen to damaged tissue may help shorten recovery time." },
          { title: "Reduced Swelling", body: "The pressure gently constricts blood vessels, which can help clear excess fluid." },
          { title: "Stem Cell Activation", body: "Research has linked HBOT with increased circulating stem cells, which play a role in regeneration." },
          { title: "Cognitive Boost", body: "Extra oxygen to the brain is associated with better focus, memory, and mental clarity." },
          { title: "Enhanced Energy (ATP)", body: "Oxygen fuels your mitochondria, supporting the production of cellular energy." },
          { title: "Immune Support", body: "Higher oxygen levels support white blood cell function and your natural defenses." },
        ],
      },
      {
        type: "prose",
        title: "How HBOT Supports Healing and Performance",
        image: img.hbotBlue2,
        alt: "Soft-sided hyperbaric chamber at Kuul Recovery Club",
        body: [
          "Oxygen helps your tissues rebuild, which is why many guests use HBOT to bounce back faster and feel less sore after hard workouts. But it isn’t just for athletes — guests also use it to support immune function, mental clarity, and better sleep.",
        ],
      },
      {
        type: "prose",
        title: "What To Expect: Oxygen Therapy HBOT in South Jordan",
        body: [
          "Our team will show you the **soft-sided 1.5 ATA chamber** and walk you through setup, so you know exactly what to expect before your session starts.",
          `First-time guests should call [${site.phone}](${site.phoneHref}) ahead to schedule a chamber session. After your first visit, ongoing HBOT access comes with [Kuul memberships](/pricing/).`,
        ],
      },
      {
        type: "cta",
        title: "Is Hyperbaric Oxygen Therapy Right for You?",
        body: "HBOT fits a wide range of fitness and wellness goals, and hyperbaric sessions are included with Kuul memberships. HBOT at Kuul is a wellness service, not a medical treatment — talk with your healthcare provider if you have questions about pressure-based recovery.",
        cta: MEMBERSHIP,
        secondary: CALL,
      },
    ],
  },

  "compression-therapy": {
    meta: {
      title: "Compression Therapy in South Jordan, UT | Kuul Club",
      description: "Recover with dynamic compression boots at Kuul Recovery Club in South Jordan. Included in every All-Inclusive Recovery Session — no time limit.",
    },
    hero: {
      eyebrow: "Services",
      title: "Compression Therapy in South Jordan",
      intro: "Slip on our dynamic compression boots, lean back, and let your legs recover. Compression is included in every All-Inclusive Recovery Session.",
      cta: BOOK_CTA,
      image: img.compressionLounge,
      imageAlt: "Guests relaxing in Normatec compression boots at Kuul Recovery Club",
    },
    blocks: [
      {
        type: "prose",
        eyebrow: "The basics",
        title: "What is Compression Therapy?",
        body: [
          "Dynamic compression uses air-filled sleeves that inflate and release in a pattern, starting at your feet and moving up your legs. That rhythmic squeeze mimics your body’s natural muscle pump to help move blood and fluid.",
          "It’s a favorite with runners, lifters, and anyone who spends long days on their feet.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Experience the Benefits",
        title: "Why guests love compression",
        items: [
          { title: "Improved circulation and lymphatic drainage", body: "Rhythmic pressure helps move blood and lymph so your legs feel fresh again." },
          { title: "Reduced muscle soreness and fatigue", body: "Flushing tired muscles can help ease the heavy, achy feeling after hard training." },
          { title: "Decreased swelling and inflammation", body: "Moving excess fluid out of your legs can help reduce puffiness and swelling." },
          { title: "Enhanced range of motion and mobility", body: "Less tightness means you can move more freely in your next workout." },
        ],
      },
      {
        type: "gallery",
        title: "Compression at Kuul",
        intro: "Recline, zip in, and relax. Our team will help you get set up on your first visit.",
        images: [
          { src: img.compressionPair, alt: "Two guests using Normatec compression boots side by side", caption: "Recover side by side with a friend." },
          { src: img.compressionSuit, alt: "A guest in a full-body compression suit wearing an eye massager", caption: "Upper- and lower-body compression." },
          { src: img.compressionHelp, alt: "A Kuul team member helping a guest into a compression jacket", caption: "We’ll help you get set up." },
        ],
      },
      {
        type: "steps",
        title: "How It Works",
        items: [
          "**Suit Up.** Slide into the compression boots while sitting or reclining. Our team will help you get set up.",
          "**Relax and Recover.** Choose your pressure and let the sleeves work while you rest, read, or listen to music.",
          "**Walk Out Feeling Lighter.** Most guests notice their legs feel lighter and less tired right after a session.",
        ],
        cta: BOOK_CTA,
      },
      {
        type: "list",
        title: "Recommended Usage for Best Results",
        items: [
          "**Frequency:** A few times a week, or after your hardest training days.",
          "**Duration:** Around 20–30 minutes per session.",
          "**Timing:** After a workout or race, or anytime your legs feel heavy.",
        ],
        outro: "Pair compression with [cold plunge](/cold-plunge/) or [sauna](/sauna/) in the same visit for a full recovery routine.",
      },
      {
        type: "faq",
        title: "Frequently asked questions",
        items: [
          { q: "Is compression therapy painful?", a: "No. It feels like a firm, rhythmic squeeze, and you can adjust the pressure to what feels comfortable." },
          { q: "Who should use compression therapy?", a: "Athletes, active adults, and anyone whose legs feel tired or heavy — including people who stand or sit for long hours. If you have a circulatory condition, check with your doctor first." },
          { q: "How soon after a workout should I come in?", a: "Anytime after training works. Many guests come in the same day, but compression still helps the next day or whenever your legs feel heavy." },
        ],
      },
      {
        type: "cta",
        title: "Ready to Reset Your Body?",
        body: "Add compression to your next visit and pair it with any of our 20+ recovery tools.",
        cta: { label: "Book a Recovery Session", href: BOOK, note: PROMO },
        secondary: CONTACT,
      },
    ],
  },

  massage: {
    meta: {
      title: "Massage Chairs & Recovery Tools in South Jordan | Kuul Club",
      description: "AI-guided massage chairs, percussion guns, EMS, and more at Kuul Recovery Club in South Jordan. All included in your recovery session.",
    },
    hero: {
      eyebrow: "Services",
      title: "Massage & Muscle Recovery",
      intro: "AI-guided massage chairs, pro-level percussion, EMS, and a full toolkit of recovery devices — all included in your visit.",
      cta: BOOK_CTA,
      image: img.massageChairs,
      imageAlt: "Zero-gravity massage chairs at Kuul Recovery Club",
    },
    blocks: [
      {
        type: "split",
        items: [
          {
            title: "AI Scan & Massage",
            body: "Our massage chairs scan your body and adjust to your shape, then work through your back, hips, and legs. Recline into a zero-gravity position and let your whole body unwind.",
            label: "Modes",
            meta: ["Deep Tissue", "Zero-G", "Compression"],
          },
          {
            title: "Pro-Level Percussion",
            body: "Percussion massage guns let you go after tight spots yourself — calves, quads, shoulders, wherever you need it. Our team can show you how to use them.",
            label: "Why guests use it",
            meta: ["Targeted", "Fast", "Effective"],
          },
        ],
      },
      {
        type: "gallery",
        title: "Unwind in the recovery lounge",
        images: [
          { src: img.massageLounge, alt: "Guests relaxing in massage chairs in Kuul’s recovery lounge", caption: "The recovery lounge." },
          { src: img.massageGun, alt: "A guest using a percussion massage gun on his shoulder", caption: "Pro-level percussion for tight spots." },
          { src: img.eyeMaskChair, alt: "A guest relaxing in a massage chair with an eye massager", caption: "Zero-G massage with eye therapy." },
        ],
      },
      {
        type: "cards",
        eyebrow: "The Kuul Toolkit",
        title: "More ways to release tension",
        items: [
          { title: "Advanced Heat & Vibration", body: "Combine warmth and vibration to loosen tight muscles before you stretch or move." },
          { title: "EMS Recovery", body: "Electrical muscle stimulation gently contracts muscles to help flush fatigue." },
          { title: "Psoas Release", body: "Tools designed to reach deep hip flexors that are hard to release on your own." },
          { title: "Heated & Vibrating Scrapers", body: "Warm, vibrating scraping tools to work through tight tissue." },
          { title: "Sauna Gua Sha", body: "Use gua sha tools in the sauna while the heat helps your muscles relax." },
          { title: "Precision Mobility", body: "Mobility tools to help you open up stiff joints and improve range of motion." },
        ],
      },
      {
        type: "cards",
        title: "Why It Works",
        items: [
          { title: "Rapid Pain Relief", body: "Targeted pressure and heat can quickly ease sore, tight spots." },
          { title: "Improved Mobility", body: "Releasing tension helps you move more freely." },
          { title: "Lymphatic Drainage", body: "Massage and compression help move fluid out of tired tissue." },
          { title: "Vascular Flush", body: "Increased blood flow brings fresh oxygen and nutrients to working muscles." },
          { title: "Nervous System Reset", body: "Slow, steady pressure helps your body shift into a relaxed state." },
          { title: "Performance Longevity", body: "Regular soft-tissue work helps keep you training consistently for years." },
        ],
      },
      {
        type: "cta",
        title: "Book your recovery session",
        body: "Massage chairs and every tool in our recovery toolkit are included in the All-Inclusive Recovery Session.",
        cta: { label: "Book a Recovery Session", href: BOOK, note: PROMO },
      },
    ],
  },

  "much-more": {
    meta: {
      title: "PEMF, Cupping & Spinal Decompression | Kuul Club",
      description: "PEMF and acupressure mats, smart cupping, EMS, vibration plates, and mobility tools at Kuul Recovery Club in South Jordan.",
    },
    hero: {
      eyebrow: "Services",
      title: "More Recovery Tools in South Jordan",
      intro: "Beyond sauna and cold plunge, Kuul has a full lineup of tools for targeted recovery. Mix and match what feels right that day, and stay as long as you need.",
      cta: BOOK_CTA,
      image: img.pemfMat,
      imageAlt: "A guest lying on a PEMF mat at Kuul Recovery Club",
    },
    blocks: [
      {
        type: "cards",
        title: "Targeted Tools for Total Body Wellness",
        items: [
          { title: "PEMF & Acupressure Mats", body: "Lie back on pulsed electromagnetic field (PEMF) and acupressure mats to relax and support recovery from head to toe." },
          { title: "Smart Cupping & Electrical Muscle Stimulation", body: "Smart cupping devices and EMS help release tight muscles and boost blood flow to the areas that need it." },
          { title: "Spinal Health and Flexibility", body: "Vibration plates and mobility tools help you decompress, open up your back, and move better." },
        ],
      },
      {
        type: "gallery",
        title: "A closer look at the tools",
        images: [
          { src: img.toolsBench, alt: "Smart cupping, EMS, and handheld recovery devices lined up at Kuul", caption: "Smart cupping, EMS, and handheld devices." },
          { src: img.acupressureMat, alt: "Acupressure mat hanging on the wall at Kuul", caption: "Acupressure and PEMF mats." },
          { src: img.decompression, alt: "Inversion table for spinal decompression at Kuul", caption: "Spinal decompression." },
        ],
      },
      {
        type: "cards",
        eyebrow: "Why Kuul",
        title: "Why Choose Kuul Club for Your Recovery?",
        items: [
          { title: "All-Inclusive Access", body: "Every session includes 20+ recovery tools. No add-on fees and no time limit during open hours." },
          { title: "A Holistic Approach to Health", body: "Combine heat, cold, light, compression, and massage to support your whole body." },
          { title: "Cutting-Edge Technology", body: "We bring together modern recovery tech you’d usually find in pro training rooms." },
        ],
        after: "[Explore our membership options](/pricing/).",
      },
      {
        type: "faq",
        title: "Frequently asked questions",
        items: [
          { q: "Do I need to book an appointment to use these tools?", a: "No. Walk-ins are welcome, and every tool is included in your session. We recommend booking your first visit so we can give you a tour." },
          { q: "Is red light therapy safe for everyone?", a: "Red light therapy is non-invasive and generally considered safe. If you’re pregnant, have a light-sensitive condition, or take light-sensitizing medication, check with your doctor first." },
          { q: "How often should I use the recovery tools?", a: "Most guests come in a few times a week. Our team can help you build a routine around your goals and schedule." },
        ],
      },
      {
        type: "cta",
        title: "Experience Recovery Like a Pro",
        body: "Get access to every tool, on your schedule, with a Kuul membership.",
        cta: { label: "Join Kuul Club Today", href: "/pricing/" },
        secondary: { label: "Book a Recovery Session", href: BOOK },
      },
    ],
  },
};
