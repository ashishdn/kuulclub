import { img } from "./images";

export const experiences = [
  { href: "/sauna/", title: "Traditional and infared saunas", image: img.traditionalSauna,
    body: "Experience deep muscle relaxation with our traditional and infrared saunas. It’s a perfect complement to the cold plunge, offering a full spectrum of recovery benefits." },
  { href: "/cold-plunge/", title: "Cold Plunge", image: img.fourPlunges,
    body: "This invigorating experience gives you a chance to have rapid recovery with reducing muscle soreness and inflammation. It’s also known to enhance mood and increase mental fortitude." },
  { href: "/contrast-therapy/", title: "Contrast Therapy", image: img.plungeRoom,
    body: "Alternate between the sauna and cold plunge at your own pace. The sauna’s warmth helps you relax and loosen up after a workout, while the cold plunge offers a refreshing reset. It’s a way to unwind after a tough training session or a long day." },
  { href: "/red-light-therapy/", title: "Red Light Therapy", image: img.redLightRoom,
    body: "Cellular repair and regeneration is stimulated by red light therapy. This non-invasive treatment supports skin health and pain reduction." },
  { href: "/hbot-hyperbaric-oxygen-therapy/", title: "HBOT (Hyperbaric Oxygen Therapy)", image: img.hbotChamber,
    body: "HBOT helps the body heal by allowing you to breathe pure oxygen in a pressurized environment. This significantly increases the oxygen delivered to your tissues, which helps with muscle recovery and reduces inflammation." },
  { href: "/compression-therapy/", title: "Compression Therapy", image: img.compressionLounge,
    body: "Compression supports lymphatic drainage and improves blood flow, making it perfect for relieving soreness and restoring tired muscles." },
  { href: "/massage/", title: "Massage Tools & Recovery Technology", image: img.massageChairs,
    body: "From massage guns to advanced muscle‑relief systems, our suite of tools helps release tension, improve mobility, and much more." },
  { href: "/much-more/", title: "More Ways to Recover, All Under One Roof", image: img.pemfMat,
    body: "Try PEMF and acupressure mats, smart cupping, electrical muscle stimulation (EMS), vibration plates, and mobility tools. With 20+ recovery tools under one roof, you can mix and match what feels right that day and stay as long as you need." },
] as { href: string; title: string; body: string; image?: string }[];

export type Goal = {
  label: string; eyebrow: string; title: string; body: string;
  link: { label: string; href: string }; image: string; alt: string;
};

export const goals: Goal[] = [
  { label: "Athletic Performance", eyebrow: "Athletic recovery",
    title: "Recover faster. Move better. Perform your best.",
    body: "Shake off heavy legs, loosen up stiff muscles, and get ready for your next workout, game, or race. Combine contrast therapy, compression boots, red light, and mobility work in one visit so you can show up ready to go again.",
    link: { label: "Explore athletic performance", href: "/athletic-recovery/" },
    image: img.plungeSign, alt: "A guest standing in a cold plunge beneath the blue Kuul sign" },
  { label: "Pain Relief", eyebrow: "Pain & inflammation",
    title: "Ease the aches. Get back to moving.",
    body: "Calm sore joints and stiff muscles with a mix of heat, cold, compression, PEMF, and red light. Our team can help you put together a routine that fits how your body feels that day.",
    link: { label: "Explore pain relief", href: "/inflammation-pain-relief/" },
    image: img.massageGun, alt: "A guest using a percussion massage gun on his shoulder at Kuul" },
  { label: "Stress Relief", eyebrow: "Stress & sleep",
    title: "Slow down. Breathe deeper. Sleep better.",
    body: "Give your nervous system a reset. Sauna, cold plunge, red light, and massage chairs help you unwind after a long day so you can rest well tonight.",
    link: { label: "Explore stress & sleep", href: "/stress-and-sleep/" },
    image: img.eyeMaskChair, alt: "A guest relaxing in a massage chair with an eye massager" },
  { label: "Healing", eyebrow: "Longevity & healing",
    title: "Invest in how you’ll feel for years to come.",
    body: "Combine hyperbaric oxygen, red light, and contrast therapy to support recovery and long-term health. Build a routine now that keeps you active later.",
    link: { label: "Explore longevity", href: "/longevity-and-biohacking/" },
    image: img.hbotChamber, alt: "Oxyrevo hyperbaric oxygen chamber at Kuul Recovery Club" },
];

export const steps = [
  { title: "Claim Your Pass", body: "New local guests can book a first visit for $20 with code **TRYKUUL**." },
  { title: "Gear Up", body: "Wear comfortable clothes and bring a swimsuit or something you can get wet in." },
  { title: "Get a Tour", body: "We’ll show you the space, answer questions, and help you pick where to start." },
  { title: "Relax & Enjoy", body: "Mix and match your recovery tools and go at your own pace. There’s no session time limit." },
];

export const reviewSummary = {
  count: 123,
  writeUrl: "https://admin.trustindex.io/api/googleWriteReview?place-id=ChIJacvXd22GUocR70Y5VuXSivs",
};

export const reviews = [
  { name: "Samantha Ross", text: "I love it here so much I got a membership after the first time!" },
  { name: "Spencer Holt", text: "Came with my son after playing padel. This place is AWESOME. Spent 75 min and could have spent more." },
  { name: "Melissa Kopinski", text: "The sauna and cold plunge are two of my favorite ways to recharge, but the compression leg therapy is hands down my favorite modality." },
  { name: "Teagan Wyss", text: "Alisha went above and beyond in her education of the equipment and how the get the most out of it." },
  { name: "Liz Licea", text: "As a professional triathlete recovery is key and Kuul has all the recovery tools imaginable." },
  { name: "Lyndsay Morger", text: "Chairs and sauna are my favorite. Staff and the owner Brig are all incredibly helpful and welcoming." },
  { name: "Alex Klaus", text: "The staff are friendly, the place is pristine. There are many tools and options for self recovery and well worth the trip." },
];

export const manifesto =
  "We built Kuul Club because we believe elite level recovery should be available for everyone not just the pros. We've ditched the day spa vibe to give you a fun, social, and high tech environment to optimize your body.";

export const manifestoPoints = [
  "We recommend booking your first visit so we can be ready for you. Walk-ins are welcome, too.",
  "Membership starting at $99/month",
  "Come anytime, stay as long as you need",
];
