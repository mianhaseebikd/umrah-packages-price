const IMAGES = [
  "/images/packages/makkah-1.jpg",
  "/images/packages/madinah-1.jpg",
  "/images/packages/makkah-2.jpg",
  "/images/packages/pkg-4.jpg",
  "/images/packages/pkg-8.jpg",
  "/images/packages/hotel-1.jpg",
  "/images/packages/madinah-2.jpg",
  "/images/packages/pkg-f.jpg",
  "/images/packages/pkg-7.jpg",
  "/images/packages/hotel-2.jpg",
  "/images/packages/pkg-d.jpg",
  "/images/packages/pkg-1.jpg",
  "/images/packages/pkg-c.jpg",
  "/images/cities/islamabad.jpg",
  "/images/cities/lahore.jpg",
];

export const GUIDES = [
  {
    slug: "how-to-perform-umrah-step-by-step",
    title: "How to Perform Umrah: Complete Step-by-Step Guide",
    excerpt:
      "Every ritual explained clearly, from entering Ihram to the final hair-cutting.",
    category: "Rituals",
  },
  {
    slug: "umrah-vs-hajj-difference",
    title: "Umrah vs Hajj: What's the Difference?",
    excerpt:
      "Understanding the key religious and practical differences between the two pilgrimages.",
    category: "Basics",
  },
  {
    slug: "best-time-to-perform-umrah",
    title: "Best Time to Perform Umrah: A Complete Guide",
    excerpt:
      "Comparing Ramadan, winter, and off-peak months for crowds, cost and comfort.",
    category: "Planning",
  },
  {
    slug: "umrah-packages-cost-guide",
    title: "Umrah Packages Cost Guide: What You'll Really Pay",
    excerpt:
      "An honest breakdown of every cost component in an Umrah trip from Pakistan.",
    category: "Pricing",
  },
  {
    slug: "umrah-checklist-what-to-pack",
    title: "Umrah Checklist: What to Pack & Prepare",
    excerpt:
      "A complete packing and preparation checklist for a smooth, stress-free trip.",
    category: "Preparation",
  },
  {
    slug: "umrah-for-first-timers",
    title: "Umrah for First-Timers: A Reassuring Guide",
    excerpt:
      "Honest answers to the questions every first-time pilgrim quietly worries about.",
    category: "First-timers",
  },
  {
    slug: "umrah-dua-guide",
    title: "Umrah Dua Guide: What to Recite at Each Step",
    excerpt:
      "The key duas for each stage of Umrah, with guidance on sincerity over memorization.",
    category: "Duas",
  },
  {
    slug: "choosing-umrah-travel-agency-pakistan",
    title: "Choosing an Umrah Travel Agency in Pakistan",
    excerpt:
      "A practical checklist for picking a safe, reliable operator for your pilgrimage.",
    category: "Agencies",
  },
  {
    slug: "what-is-umrah-complete-guide",
    title: "What is Umrah? Complete Guide for Pakistani Pilgrims",
    excerpt:
      "Everything you need to know about Umrah, meaning, steps, cost, and how it differs from Hajj.",
    category: "Basics",
  },
  {
    slug: "how-to-wear-ihram",
    title: "How to Wear Ihram: Step-by-Step Guide for Men & Women",
    excerpt:
      "Correct method of wearing Ihram, what is forbidden, and the most common mistakes to avoid.",
    category: "Rituals",
  },
  {
    slug: "umrah-duas-arabic-urdu-english",
    title: "Umrah Duas in Arabic with Urdu & English Translation",
    excerpt:
      "Talbiyah, Tawaf, Sa'i, and Zamzam duas with Arabic text and full translation for Pakistani pilgrims.",
    category: "Duas",
  },
  {
    slug: "umrah-rules-requirements-2026",
    title: "Umrah Rules & Requirements for Pakistani Pilgrims 2026",
    excerpt:
      "Visa requirements, Mahram rules for women, vaccinations, banned items, and visa duration.",
    category: "Rules",
  },
  {
    slug: "complete-umrah-guide-a-to-z-2026",
    title: "Complete Umrah Guide for Pakistani Pilgrims: A to Z 2026",
    excerpt:
      "From booking and visa to airport, rituals, Madinah, and coming home, step by step.",
    category: "Complete Guide",
  },
  {
    slug: "umrah-health-tips",
    title: "Umrah Health Tips: Stay Healthy During Your Pilgrimage",
    excerpt:
      "Managing heat, essential medicines to pack, crowd safety, foot care, and what to do if you get sick.",
    category: "Health",
  },
  {
    slug: "economy-vs-5-star-umrah-packages",
    title: "Economy vs 5-Star Umrah: Which Package Should You Choose?",
    excerpt:
      "Honest comparison of economy and luxury Umrah packages, real prices, distances, and trade-offs.",
    category: "Pricing",
  },
].map((guide, index) => ({
  ...guide,
  image: IMAGES[index % IMAGES.length],
}));
