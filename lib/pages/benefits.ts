import { img } from "../images";
import type { PageData } from "./types";
import { BOOK, BOOK_CTA, CONTACT, INTRO_CTA } from "./shared";

export const benefitPages: Record<string, PageData> = {
  "athletic-recovery": {
    meta: {
      title: "Athletic Recovery for Athletes in South Jordan | Kuul Club",
      description: "Cold plunge, sauna, compression, HBOT, and mobility tools for athletes in South Jordan. Walk in after training and recover with no time limit.",
      image: img.plungeSign,
    },
    hero: {
      eyebrow: "Benefits",
      title: "Athletic Recovery in South Jordan",
      intro: "Cold plunge, sauna, and compression after training. Walk in or book ahead, then use as many recovery tools as you need.",
      cta: BOOK_CTA,
      image: img.plungeSign,
      imageAlt: "A guest standing in a cold plunge beneath the blue Kuul sign",
    },
    blocks: [
      {
        type: "cards",
        title: "Engineered for those who refuse to stay sidelined.",
        items: [
          { title: "The Competitive Athlete", body: "Bounce back between games, meets, and two-a-days so you can show up ready." },
          { title: "The Weekend Warrior", body: "Shake off Saturday’s game or long ride so Monday doesn’t hurt." },
          { title: "The Endurance Athlete", body: "Flush heavy legs after long miles and keep your training block on track." },
          { title: "The Strength Trainee", body: "Ease soreness after heavy sessions so you can hit your next lift hard." },
        ],
      },
      {
        type: "gallery",
        title: "Your post-training routine",
        images: [
          { src: img.plungeSmile, alt: "An athlete smiling in a cold plunge tub at Kuul", caption: "Cold plunge after training." },
          { src: img.compressionSuit, alt: "An athlete recovering in a full-body compression suit", caption: "Compression to flush tired legs." },
          { src: img.massageGun, alt: "An athlete using a percussion massage gun on his shoulder", caption: "Percussion for tight spots." },
        ],
      },
      {
        type: "list",
        eyebrow: "The Elite Tier",
        title: "The “Big Guns”",
        items: [
          "**Hyperbaric Oxygen (HBOT)** — breathe concentrated oxygen under pressure to support tissue repair.",
          "**Traditional High-Heat Sauna** — loosen up and relax after hard efforts.",
          "**The Cold Plunge** — four tubs from 52°F down to 37°F for a fast reset.",
          "**Red Light Therapy (PBM)** — full-body panels to support recovery between sessions.",
          "**Normatec Compression** — dynamic compression boots to flush tired legs.",
        ],
      },
      {
        type: "list",
        eyebrow: "Active Recovery Zone",
        title: "The “Active Recovery” Zone",
        items: [
          "**Percussive Therapy** — massage guns for targeted relief.",
          "**EMS (Electrical Muscle Stimulation)** — gentle contractions to help flush fatigue.",
          "**Manual Modalities** — scrapers, gua sha, and mobility tools.",
          "**Zero-Gravity Massage Chairs** — full-body massage in a reclined position.",
          "**PEMF Therapy** — mats that help your body relax and recover.",
        ],
      },
      {
        type: "prose",
        title: "The pro locker room standard",
        image: img.plungeJump,
        alt: "A guest climbing into a cold plunge tub under the Kuul sign",
        body: [
          "Pro teams don’t put their athletes on a timer or make them pick one service from a menu. Neither do we. Every visit includes all of our tools, with no time caps during open hours — so you can build the recovery routine your training actually needs.",
        ],
      },
      {
        type: "cta",
        title: "South Jordan athletes, this is your recovery room.",
        body: "Come in after your next workout, game, or race and see what full-access recovery feels like.",
        cta: { label: "Book a Recovery Session", href: BOOK },
        secondary: CONTACT,
      },
    ],
  },

  "longevity-and-biohacking": {
    meta: {
      title: "Longevity & Biohacking in South Jordan, UT | Kuul Club",
      description: "Build a proactive longevity routine with HBOT, red light, sauna, cold plunge, PEMF, and compression at Kuul Recovery Club in South Jordan.",
      image: img.infraredSauna,
    },
    hero: {
      eyebrow: "Benefits",
      title: "Optimize Your Healthspan",
      intro: "Don’t wait for something to break. Build a proactive routine that supports how you feel — and how you move — for decades.",
      cta: BOOK_CTA,
      image: img.redLightProfile,
      imageAlt: "A guest standing in front of a full-body red light panel at Kuul",
    },
    blocks: [
      {
        type: "prose",
        eyebrow: "Medicine 3.0",
        title: "Proactive, not reactive",
        image: img.hbotRoom,
        alt: "Hyperbaric chamber in Kuul’s private HBOT room",
        body: [
          "Traditional care often steps in after something goes wrong. A longevity mindset flips that around: you invest in your body now so you stay strong, sharp, and independent later.",
          "Biohacking simply means using tools and data to help your body work better. At Kuul, that means stacking recovery tools that support your cells, your nervous system, and your circulation — all in one visit.",
        ],
      },
      {
        type: "cards",
        title: "Our longevity stacks",
        items: [
          { title: "Mitochondrial Biohacking (HBOT + Red Light)", body: "Pair hyperbaric oxygen with red light therapy to support cellular energy and repair." },
          { title: "Autonomic Resilience (Traditional Sauna + Cold Plunge)", body: "Train your body to handle stress by moving between intense heat and cold." },
          { title: "Cardiovascular & Cognitive Defense", body: "Regular heat and cold exposure challenge your circulation and help you feel clear-headed." },
          { title: "Clearing “Inflammaging” (PEMF + Compression)", body: "Support circulation and lymphatic flow to help your body manage everyday inflammation." },
        ],
      },
      {
        type: "gallery",
        title: "The tools behind the stacks",
        images: [
          { src: img.hbotChamber, alt: "Oxyrevo hyperbaric oxygen chamber at Kuul", caption: "Hyperbaric oxygen chamber." },
          { src: img.redLightWoman, alt: "A guest during a red light therapy session", caption: "Full-body red light." },
          { src: img.saunaFriends, alt: "Two guests talking in Kuul’s traditional sauna", caption: "Traditional sauna." },
        ],
      },
      {
        type: "prose",
        title: "What are you training for?",
        image: img.plungeLaugh,
        alt: "A guest laughing in a cold plunge tub at Kuul",
        body: [
          "Think about what you want to be able to do in your 70s and 80s: hike with your grandkids, carry your own groceries, get up off the floor with ease. That’s your “Marginal Decathlon” — and it starts with how you train and recover today.",
          "Kuul is your laboratory: 20+ tools, no time limits, and a team that can help you experiment and find what works for your body.",
        ],
      },
      {
        type: "cta",
        title: "Start building your longevity routine",
        body: "Try every tool in one visit and see how you feel.",
        cta: INTRO_CTA,
      },
    ],
  },

  "inflammation-pain-relief": {
    meta: {
      title: "Inflammation & Pain Relief in South Jordan | Kuul Club",
      description: "Drug-free tools for chronic pain and inflammation: contrast therapy, PEMF, red light, HBOT, and compression at Kuul Recovery Club in South Jordan.",
      image: img.plungeTub,
    },
    hero: {
      eyebrow: "Benefits",
      title: "Chronic Pain? Inflammation? We Can Help!",
      intro: "Natural, drug-free recovery tools that work on the root causes of everyday aches, stiffness, and swelling.",
      cta: BOOK_CTA,
      image: img.plungeTub,
      imageAlt: "A guest in a cold plunge tub under blue lighting",
    },
    blocks: [
      {
        type: "cards",
        eyebrow: "Four Pillars of Relief",
        title: "How Kuul helps you feel better",
        items: [
          {
            title: "Thermal Shock (The Vascular Pump)",
            body: "**The Problem:** Stiff, sore tissue with sluggish blood flow.\n\n**The Kuul Solution:** Move between the sauna and cold plunge.\n\n**The Result:** Blood vessels open and close, helping move fresh blood through tired tissue.",
          },
          {
            title: "Cellular Communication (PEMF & Red Light)",
            body: "**The Problem:** Cells that are slow to repair.\n\n**The Kuul Solution:** PEMF mats and full-body red light panels.\n\n**The Result:** Support for cellular energy and your body’s natural repair processes.",
          },
          {
            title: "Deep Tissue Oxygenation (Hyperbaric Oxygen Therapy)",
            body: "**The Problem:** Injured or inflamed areas that aren’t getting enough oxygen.\n\n**The Kuul Solution:** Sessions in our hyperbaric chamber.\n\n**The Result:** More oxygen delivered to tissue to support healing.",
          },
          {
            title: "Mechanical Lymphatic Drainage (Dynamic Compression)",
            body: "**The Problem:** Swelling and fluid buildup.\n\n**The Kuul Solution:** Dynamic compression boots.\n\n**The Result:** Rhythmic pressure helps move excess fluid out of your legs.",
          },
        ],
      },
      {
        type: "gallery",
        title: "Relief, your way",
        images: [
          { src: img.compressionPair, alt: "Two guests using compression boots at Kuul", caption: "Dynamic compression." },
          { src: img.pemfMat, alt: "A guest resting on a PEMF mat", caption: "PEMF mats." },
          { src: img.redLightMan, alt: "A guest between full-body red light panels", caption: "Red light therapy." },
        ],
      },
      {
        type: "prose",
        title: "Recovery without the clock",
        image: img.massageLounge,
        alt: "Guests relaxing in massage chairs in Kuul’s recovery lounge",
        body: [
          "Pain doesn’t follow a schedule, so neither do we. There are no timers and no session limits — use the tools you need for as long as you need during open hours.",
        ],
      },
      {
        type: "list",
        title: "We provide targeted relief for:",
        items: [
          "**Joint & Nerve Pain** — stiffness, aches, and everyday discomfort.",
          "**Systemic Inflammation** — the all-over soreness that slows you down.",
          "**Injury & Post-Op** — supporting your recovery alongside your care team.",
          "**Daily Mobility** — moving more freely through your day.",
        ],
        outro: "Kuul is a wellness facility, not a medical clinic. Talk with your doctor about any medical condition.",
      },
      {
        type: "cta",
        title: "Stop Managing Pain. Start Living Again.",
        body: "Try every tool in a $20 intro session and see how much better you can feel.",
        cta: INTRO_CTA,
      },
    ],
  },

  "stress-and-sleep": {
    meta: {
      title: "Stress & Sleep Recovery in South Jordan | Kuul Club",
      description: "Lower stress and sleep deeper with sauna, cold plunge, red light, PEMF, and massage at Kuul Recovery Club in South Jordan. Try the Kuul Sunset Protocol.",
      image: img.saunaHero,
    },
    hero: {
      eyebrow: "Benefits",
      title: "The Science of Rest",
      intro: "Shift your nervous system from “Fight or Flight” to “Rest and Digest.”",
      cta: BOOK_CTA,
      image: img.eyeMaskChair,
      imageAlt: "A guest relaxing in a massage chair with an eye massager at Kuul",
    },
    blocks: [
      {
        type: "cards",
        title: "What regular recovery does for stress and sleep",
        items: [
          { title: "Cortisol Reset", body: "**The Benefit:** Heat and cold followed by deep relaxation help your body come down from a stressful day." },
          { title: "Deep Sleep (REM) Boost", body: "**The Benefit:** An evening sauna session can help you wind down and fall asleep more easily." },
          { title: "Nervous System Balance", body: "**The Benefit:** Slow breathing in the cold plunge trains you to stay calm under stress." },
          { title: "Cellular De-Stressing", body: "**The Benefit:** Red light and PEMF support your body’s recovery at the cellular level." },
          { title: "The “Digital Detox”", body: "**The Benefit:** Time in the sauna and plunge is time away from your screen." },
          { title: "Improved Heart Rate Variability (HRV)", body: "**The Benefit:** A consistent recovery routine can support a healthier HRV — a key marker of resilience." },
        ],
      },
      {
        type: "media",
        eyebrow: "The Kuul Philosophy",
        title: "Decoding Rest",
        image: img.lounge,
        alt: "Guests resting in massage chairs and compression boots in Kuul’s recovery lounge",
        body: [
          "Rest isn’t just doing nothing. Real rest happens when your nervous system feels safe enough to switch off. Our tools are designed to guide your body there — first with a challenge, then with deep relaxation.",
        ],
      },
      {
        type: "steps",
        eyebrow: "The Kuul Sunset Protocol",
        title: "A 4-Step Journey to Deep Neurological Rest",
        items: [
          "**Thermal Reset (Sauna + Cold Plunge).**\n\n**The Science:** Heat raises your core temperature; cold brings it back down.\n\n**The Sleep Benefit:** That drop in body temperature is a natural signal that it’s time to sleep.",
          "**Mitochondrial Charge (Red Light Therapy).**\n\n**The Science:** Red and near-infrared light support cellular energy without blue-light glare.\n\n**The Sleep Benefit:** A calm, warm way to wind down in the evening.",
          "**Frequency Grounding (PEMF Mats).**\n\n**The Science:** PEMF mats deliver gentle pulsed electromagnetic fields while you lie still.\n\n**The Sleep Benefit:** Helps your body settle into a relaxed state.",
          "**Tactile Decompression (Massage + Eye Therapy).**\n\n**The Science:** Steady pressure and warmth calm your nervous system.\n\n**The Sleep Benefit:** You leave relaxed and ready for bed.",
        ],
      },
      {
        type: "cards",
        title: "Why the Order Works",
        items: [
          { title: "The Flush", body: "Heat and cold get your circulation moving." },
          { title: "The Signal", body: "Your body temperature drops, signaling it’s time to rest." },
          { title: "The Silence", body: "Light, PEMF, and massage quiet your nervous system." },
          { title: "The Result", body: "You head home calm and ready for deeper sleep." },
        ],
      },
      {
        type: "cta",
        title: "Simple. Seamless. Effective.",
        body: "Come in for an evening session, follow the Sunset Protocol, and go home ready to sleep.",
        cta: { label: "Book a Recovery Session", href: BOOK, note: "First-time local guests pay $20 with code **TRYKUUL**." },
      },
    ],
  },
};
