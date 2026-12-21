/*
 * Blog index data. Posts still live on the current WordPress site, so links point there.
 * When posts are migrated, change `href` to the new route.
 */
const wp = "https://kuulclub.com/wp-content/uploads";

export type Topic = "Cold Plunge" | "Sauna" | "Red Light" | "HBOT" | "Compression" | "Recovery";

export type Post = { title: string; href: string; excerpt: string; topic: Topic; image?: string; alt?: string };

/** WordPress listing thumbnails end in -300x200 etc; drop the suffix to get the original upload. */
const full = (thumb: string) => `${wp}/${thumb.replace(/-\d+x\d+(\.\w+)$/, "$1")}`;

const post = (title: string, slug: string, topic: Topic, excerpt: string, thumb?: string, alt?: string): Post => ({
  title, topic, excerpt, alt: alt ?? title,
  href: `https://kuulclub.com/${slug}/`,
  image: thumb ? full(thumb) : undefined,
});

export const posts: Post[] = [
  post("25 Promising Benefits of Hyperbaric Oxygen for Wellness and Recovery", "25-promising-benefits-of-hyperbaric-oxygen-for-wellness-and-recovery", "HBOT",
    "What could hyperbaric oxygen offer for wellness and recovery?", "2026/05/38329-scaled.jpg", "Hyperbaric oxygen chamber at Kuul"),
  post("How Does Red Light Therapy Work? A Simple Guide", "how-does-red-light-therapy-work", "Red Light",
    "Red light therapy is a simple idea built around a surprisingly complex biological response.", "2026/02/EvolveHumanLabs_2022_photos_social-43-300x200.webp"),
  post("Red Light Therapy: The Complete Guide to Recovery and Wellness", "complete-guide-red-light-therapy", "Red Light",
    "What is red light therapy, and how can it fit into your recovery routine?", "2026/02/EvolveHumanLabs_2022_photos_social-99-300x225.webp"),
  post("Sauna Before Bed: Can It Help You Sleep Better?", "sauna-before-bed", "Sauna",
    "Getting quality sleep is an important part of feeling well.", "2026/09/sauna-2-300x200.jpg"),
  post("Sauna Temperature & Safety: Is Sauna Safe for Everyone?", "sauna-temperature-safety", "Sauna",
    "Sauna bathing can be a relaxing part of a wellness routine.", "2026/08/sauna-300x164.jpg"),
  post("Sauna Etiquette: Common Mistakes to Avoid", "sauna-etiquette-common-mistakes", "Sauna",
    "A sauna can be one of the simplest ways to slow down after a busy day.", "2026/08/Gemini_Generated_Image_8fa1sh8fa1sh8fa1-300x164.jpg"),
  post("How Long Should You Stay in a Sauna?", "how-long-should-you-stay-in-a-sauna", "Sauna",
    "If you’re new to sauna, one of the first things you may wonder is how long to stay in.", "2026/08/12-300x200.jpg"),
  post("Benefits of Sauna After Workout", "sauna-before-or-after-workout", "Sauna",
    "If you enjoy both exercise and sauna, it’s natural to wonder which should come first.", "2026/02/imgi_1_hero-sauna-CStsA5-B-300x169.jpg"),
  post("Traditional Sauna Benefits Beyond Relaxation", "traditional-sauna-benefits", "Sauna",
    "Traditional sauna is about more than relaxation.", "2026/02/DSC03454-300x200.jpg"),
  post("Benefits of Infrared Sauna for Recovery", "infrared-sauna-for-recovery", "Sauna",
    "Recovery is more than what happens after a workout.", "2026/02/DSC08379-300x200.jpg"),
  post("Traditional vs. Infrared Sauna: Everything You Need to Know", "traditional-vs-infrared-sauna", "Sauna",
    "Choosing a sauna sounds simple until you start comparing the different options.", "2026/02/DSC03433-Enhanced-NR-1920w-200x300.webp"),
  post("Cold Plunge and Muscle Recovery: What Does the Research Say?", "muscle-recovery-cold-plunge", "Cold Plunge",
    "Recovery doesn’t end when your workout does.", "2026/02/DSC08642-1-300x200.jpg"),
  post("Is Cold Plunge Safe? Benefits, Risks, and Precautions", "is-cold-plunge-safe", "Cold Plunge",
    "Cold plunges have become one of the most talked-about recovery practices.", "2026/02/DSC08565-300x200.jpg"),
  post("Common Cold Plunge Mistakes Beginners Should Avoid", "common-cold-plunge-mistakes", "Cold Plunge",
    "Everyone starts somewhere.", "2026/02/DSC08569-300x200.jpg"),
  post("The Best Time to Take a Cold Plunge: Before or After Exercise?", "best-time-to-take-a-cold-plunge", "Cold Plunge",
    "The question sounds simple. The answer usually isn’t.", "2026/02/DSC08412-300x200.jpg"),
  post("How Long Should You Stay in a Cold Plunge?", "how-long-should-you-stay-in-a-cold-plunge", "Cold Plunge",
    "It’s usually the first question people ask.", "2026/02/DSC08456-300x200.jpg"),
  post("Cold Plunge vs Ice Bath: What’s the Difference?", "cold-plunge-vs-ice-bath", "Cold Plunge",
    "Ask two different people what a cold plunge is, and you may get two different answers.", "2026/02/hero-bg-N66bZRwS-300x169.jpg"),
  post("Cold Plunge or Sauna First? How to Choose the Best Order for Recovery", "cold-plunge-or-sauna-first", "Recovery",
    "It’s one of the most common questions in recovery.", "2026/02/DSC03454-300x200.jpg"),
  post("The Complete Beginner’s Guide to Cold Water Therapy", "cold-water-therapy-guide", "Cold Plunge",
    "Not too long ago, conversations about recovery were mostly reserved for professional athletes.", "2026/02/DSC08428-300x200.jpg"),
  post("The Best Recovery Technologies for Athletes in South Jordan", "recovery-technologies-for-athletes", "Recovery",
    "What recovery technologies are helping athletes perform at their best?", "2026/02/DSC03411-1920w-200x300.webp"),
  post("The Science of Cold Therapy: Key Benefits of Cold Plunge at Kuul Recovery Club", "benefits-of-cold-plunge", "Cold Plunge",
    "Wading into ice-cold water sounds challenging — here’s why so many people do it anyway.", "2026/03/DSC08528-1920w-300x200.webp"),
  post("What Are the Benefits of Red Light Therapy?", "kuulclub-club-red-light-therapy", "Red Light",
    "Chronic inflammation and muscle fatigue can slow you down. Here’s how red light can help.", "2026/02/EvolveHumanLabs_2022_photos_social-99-300x225.webp"),
  post("What Are the Benefits of Compression Therapy?", "what-are-the-benefits-of-compression-sleeves", "Compression",
    "Recovery is an essential part of maintaining an active and healthy lifestyle.", "2026/02/NormaTec-1-300x211.webp", "Normatec compression boots at Kuul Club"),
];

export const topics: Topic[] = ["Cold Plunge", "Sauna", "Red Light", "HBOT", "Compression", "Recovery"];
