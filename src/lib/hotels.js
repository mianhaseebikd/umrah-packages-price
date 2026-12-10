function paragraphs(...chunks) {
  return chunks.map((text) => `<p>${text}</p>`).join("\n");
}

function buildHotelContent(hotel) {
  const cityFocus =
    hotel.city === "Makkah"
      ? "Masjid al-Haram, Tawaf routines and evening prayer timings"
      : "Masjid Nabawi, Rawdah visits and calmer Madinah nights";

  return `
${paragraphs(
  `<strong>${hotel.name}</strong> is a popular ${hotel.stars}-star Umrah hotel choice in ${hotel.city} for Pakistani pilgrims who want clear walking distance, practical room options and a stay that supports worship rather than wasting energy on long transfers. Most travellers shortlist this hotel when comparing package comfort, elder-friendly access and overall value for their Umrah dates.`,
  `Location is usually the first decision. ${hotel.name} is commonly described as ${hotel.distance}. That distance matters for Fajr and Isha walks, family groups with children, and elders who prefer shorter routes between the hotel and the Haram area. Always confirm the exact tower, entrance and shuttle plan on your written quotation before you pay.`,
  `For Pakistani groups, room sharing changes both price and privacy. Quad and triple rooms keep package totals lower, while double rooms suit couples who want quieter rest between prayers. Ask whether rooms are connecting, whether cribs are available, and how late check-in works after Jeddah or Madinah airport arrivals.`,
)}
<h2>Who ${hotel.name} suits best</h2>
${paragraphs(
  `${hotel.shortFocus} Families often choose this hotel when they want predictable logistics and a clear night split between Makkah and Madinah. First-timers value simple directions from the lobby to prayer areas, while repeat pilgrims look for consistent housekeeping, reliable lifts and breakfast timing that fits Salah.`,
  `If you are travelling in peak months such as Ramadan or December school holidays, book earlier. Nearer hotels fill faster and operators may offer alternate towers in the same category. A slightly farther hotel with a dependable shuttle can still work — but only if the shuttle frequency is confirmed in writing.`,
)}
<h2>Distance, transport and daily routine</h2>
${paragraphs(
  `A typical Umrah day around ${hotel.city} revolves around ${cityFocus}. Your hotel choice should reduce fatigue, not add it. Confirm whether the published distance is walking distance, approximate metres, or a shuttle-assisted route. Crowds, weather and construction can change the real feel of that walk.`,
  `Airport transfers, Ziyarat departures and luggage handling should also be clear. Many Pakistan packages include group transport; private car options cost more but help elders. Keep the hotel voucher, WhatsApp group link and emergency contact saved offline for late-night arrivals.`,
)}
<ul>
  <li>Confirm walking distance vs shuttle dependence</li>
  <li>Ask for exact room type and bed configuration</li>
  <li>Check breakfast timing against Fajr and morning plans</li>
  <li>Verify late check-in after flight delays</li>
  <li>Review refund and hotel change policy before deposit</li>
</ul>
<h2>How ${hotel.name} fits Umrah package pricing</h2>
${paragraphs(
  `Hotel star rating does not change Umrah validity. It changes comfort, distance and package cost. ${hotel.name} sits in the ${hotel.categoryLabel} band used across many Pakistan packages. Compare this hotel against alternatives in the same star group before deciding — a nearer lobby can be worth more than a lower sticker price.`,
  `When you request a quote from UmrahPackagePrice.pk, share your travel month, departure city, passenger count and whether you prefer ${hotel.city} nights on arrival or later in the itinerary. We help you compare ${hotel.name} with similar hotels so inclusions stay transparent. You can also browse <a href="/umrah">Umrah packages from Pakistan</a> and match this hotel to economy, family or 5 star styles.`,
  `Always match the hotel name on marketing screenshots with the name printed on your voucher. Seasonal renovations, wing changes and operator substitutions happen. If the hotel changes, ask for the new distance and room basis immediately.`,
)}
<h2>Booking checklist for Pakistani pilgrims</h2>
${paragraphs(
  `Before finalising ${hotel.name}, confirm passport validity, Nusuk-related steps, flight timings and whether airfare is included. Pack unscented toiletries for Ihram days, comfortable sandals and any regular medicines. Keep a small buffer in shorter packages for delays.`,
  `${hotel.name} works best when the rest of the package is equally clear: Makkah–Madinah night split, ground transport type, visa handling and meal plan. Compare more stays on our <a href="/hotels">Umrah hotels</a> page, then use the enquiry form here for a date-specific quotation with this hotel preference noted.`,
)}
<blockquote><p>${hotel.tagline} Compare distance and room type carefully — those two details decide comfort more than marketing labels.</p></blockquote>
`;
}

function buildFaqs(hotel) {
  return [
    {
      q: `Where is ${hotel.name} located?`,
      a: `${hotel.name} is in ${hotel.city}. It is commonly listed as ${hotel.distance}. Confirm the exact entrance and walking route on your voucher.`,
    },
    {
      q: `Is ${hotel.name} good for families from Pakistan?`,
      a: `Yes for many families, especially when room sharing and lift access are confirmed. Ask about connecting rooms and elder-friendly floors before booking.`,
    },
    {
      q: `Does a higher star hotel make Umrah more valid?`,
      a: `No. Umrah validity depends on correctly performing the rituals. Hotel category mainly affects comfort, distance and price.`,
    },
    {
      q: `Can I request ${hotel.name} in a custom package?`,
      a: `Yes. Share your month, city and passengers in the enquiry form and ask for a written quote with this hotel preference.`,
    },
    {
      q: `Is shuttle service always included?`,
      a: `Not always. Some stays are walking distance; others rely on shuttle or package transport. Confirm frequency and timing in writing.`,
    },
    {
      q: `What room types are commonly offered?`,
      a: `Quad, triple and double sharing are common in Pakistan Umrah packages. Couples usually prefer double rooms; families often choose quad or triple.`,
    },
    {
      q: `How early should I book ${hotel.name}?`,
      a: `Book earlier for Ramadan, December and peak school holidays. Nearer hotels in ${hotel.city} fill faster in those periods.`,
    },
    {
      q: `What if the operator changes the hotel?`,
      a: `Ask for the replacement hotel name, distance and room basis immediately. Do not accept a vague “similar hotel” without written details.`,
    },
  ];
}

export const HOTEL_CATEGORIES = [
  {
    slug: "3-star",
    title: "3 Star Hotels",
    tagline: "Value stays with essential comfort for Umrah.",
    features: ["Budget Friendly", "Reliable Basics", "Package Ready"],
    href: "/3-star-umrah-hotels",
    image: "/images/packages/makkah-1.jpg",
    icon: "stars",
    star: "3 Star",
  },
  {
    slug: "4-star",
    title: "4 Star Hotels",
    tagline: "Balanced comfort for families and couples.",
    features: ["Better Rooms", "Smooth Stay", "Great Value"],
    href: "/4-star-umrah-hotels",
    image: "/images/packages/hotel-2.jpg",
    icon: "stars",
    star: "4 Star",
  },
  {
    slug: "5-star",
    title: "5 Star Hotels",
    tagline: "Premium hotels with shorter walks and higher comfort.",
    features: ["Premium Stay", "Nearer Access", "VIP Comfort"],
    href: "/5-star-umrah-hotels",
    image: "/images/packages/hotel-1.jpg",
    icon: "stars",
    star: "5 Star",
  },
  {
    slug: "luxury",
    title: "Luxury Hotels",
    tagline: "Exclusive Umrah stays for maximum ease.",
    features: ["Luxury Rooms", "Top Service", "Prime Location"],
    href: "/luxury-umrah-hotels",
    image: "/images/packages/makkah-2.jpg",
    icon: "gem",
    star: "Luxury",
  },
  {
    slug: "makkah",
    title: "Makkah Hotels",
    tagline: "Hotels planned around Masjid al-Haram access.",
    features: ["Haram Access", "Prayer Focus", "Family Options"],
    href: "/makkah-umrah-hotels",
    image: "/images/packages/makkah-3.jpg",
    icon: "kaaba",
    star: "Makkah",
  },
  {
    slug: "madinah",
    title: "Madinah Hotels",
    tagline: "Calm stays near Masjid Nabawi for restful nights.",
    features: ["Nabawi Access", "Quiet Rest", "Group Friendly"],
    href: "/madinah-umrah-hotels",
    image: "/images/packages/madinah-1.jpg",
    icon: "moon",
    star: "Madinah",
  },
];

const HOTEL_SEED = [
  {
    slug: "al-kiswah-inn",
    name: "Al Kiswah Inn",
    city: "Makkah",
    stars: "3",
    category: "3-star",
    categoryLabel: "3 Star",
    distance: "about 650m from Haram",
    image: "/images/packages/makkah-1.jpg",
    tagline: "Practical Makkah stay for budget-conscious Umrah groups.",
    shortFocus: "It suits economy packages that still need dependable access for daily prayers.",
  },
  {
    slug: "elaf-kinda-hotel",
    name: "Elaf Kinda Hotel",
    city: "Makkah",
    stars: "3",
    category: "3-star",
    categoryLabel: "3 Star",
    distance: "a short shuttle or walk depending on crowds",
    image: "/images/packages/makkah-3.jpg",
    tagline: "A familiar 3 star option in many Pakistan Umrah packages.",
    shortFocus: "It works well for first-timers comparing value hotels in Makkah.",
  },
  {
    slug: "swissotel-makkah",
    name: "Swissotel Makkah",
    city: "Makkah",
    stars: "5",
    category: "5-star",
    categoryLabel: "5 Star / Luxury",
    distance: "about 150m from Haram",
    image: "/images/packages/hotel-1.jpg",
    tagline: "Premium near-Haram comfort for shorter walks and calmer nights.",
    shortFocus: "It is often chosen by elders and couples who prioritise location.",
  },
  {
    slug: "conrad-makkah",
    name: "Conrad Makkah",
    city: "Makkah",
    stars: "5",
    category: "5-star",
    categoryLabel: "5 Star / Luxury",
    distance: "very close walking access to Haram",
    image: "/images/packages/makkah-2.jpg",
    tagline: "Luxury Makkah stay focused on convenience and premium service.",
    shortFocus: "It fits luxury and 5 star packages where walking ease matters most.",
  },
  {
    slug: "hilton-suites-makkah",
    name: "Hilton Suites Makkah",
    city: "Makkah",
    stars: "4",
    category: "4-star",
    categoryLabel: "4 Star",
    distance: "convenient Haram-side access for families",
    image: "/images/packages/hotel-2.jpg",
    tagline: "Balanced 4 star comfort for family Umrah itineraries.",
    shortFocus: "It suits travellers who want better rooms without full luxury pricing.",
  },
  {
    slug: "pullman-zamzam",
    name: "Pullman ZamZam",
    city: "Makkah",
    stars: "5",
    category: "luxury",
    categoryLabel: "Luxury",
    distance: "prime location near Haram",
    image: "/images/packages/makkah-night.jpg",
    tagline: "A luxury landmark stay for premium Umrah packages.",
    shortFocus: "It is shortlisted when location and hotel brand confidence come first.",
  },
  {
    slug: "shaza-al-madinah",
    name: "Shaza Al Madinah",
    city: "Madinah",
    stars: "5",
    category: "5-star",
    categoryLabel: "5 Star",
    distance: "about 200m from Masjid Nabawi",
    image: "/images/packages/madinah-1.jpg",
    tagline: "Premium Madinah comfort close to Masjid Nabawi.",
    shortFocus: "It helps pilgrims rest well between Rawdah and prayer routines.",
  },
  {
    slug: "anwar-al-madinah",
    name: "Anwar Al Madinah",
    city: "Madinah",
    stars: "4",
    category: "4-star",
    categoryLabel: "4 Star",
    distance: "about 400m from Masjid Nabawi",
    image: "/images/packages/madinah-2.jpg",
    tagline: "Popular Madinah hotel for balanced comfort and access.",
    shortFocus: "It works for mixed family groups comparing 4 star Madinah options.",
  },
  {
    slug: "saja-al-madinah",
    name: "Saja Al Madinah",
    city: "Madinah",
    stars: "3",
    category: "3-star",
    categoryLabel: "3 Star",
    distance: "practical access for economy Madinah nights",
    image: "/images/packages/pkg-4.jpg",
    tagline: "Value Madinah stay commonly used in economy packages.",
    shortFocus: "It suits budget itineraries that still need clear Nabawi access planning.",
  },
  {
    slug: "millennium-al-aqeeq",
    name: "Millennium Al Aqeeq",
    city: "Madinah",
    stars: "4",
    category: "4-star",
    categoryLabel: "4 Star",
    distance: "well-known Madinah location for package groups",
    image: "/images/packages/pkg-7.jpg",
    tagline: "Reliable 4 star Madinah option for Pakistan group packages.",
    shortFocus: "It is often chosen when operators need consistent group handling.",
  },
  {
    slug: "hilton-madinah",
    name: "Hilton Madinah",
    city: "Madinah",
    stars: "5",
    category: "luxury",
    categoryLabel: "Luxury",
    distance: "premium Madinah positioning near Masjid Nabawi",
    image: "/images/packages/hotel-1.jpg",
    tagline: "Luxury Madinah stay for quieter premium Umrah nights.",
    shortFocus: "It fits couples and elders who want higher comfort after Makkah.",
  },
  {
    slug: "raffles-makkah-palace",
    name: "Raffles Makkah Palace",
    city: "Makkah",
    stars: "5",
    category: "luxury",
    categoryLabel: "Luxury",
    distance: "exclusive near-Haram luxury positioning",
    image: "/images/packages/makkah-4.jpg",
    tagline: "Ultra-premium Makkah hotel for luxury Umrah packages.",
    shortFocus: "It is selected when travellers want the highest comfort tier available.",
  },
];

/** Lightweight hotel cards for listing pages (no long HTML). */
export const HOTELS = HOTEL_SEED.map((hotel) => ({
  ...hotel,
  title: `${hotel.name} Umrah Hotel`,
  eyebrow: `${hotel.city} hotel`,
  heroTitle: `${hotel.name} for Umrah`,
  description: `${hotel.name} in ${hotel.city} — ${hotel.distance}. Compare comfort, room options and package fit for Pakistani pilgrims.`,
  intro: `${hotel.name} is a ${hotel.categoryLabel} Umrah hotel in ${hotel.city}, commonly listed as ${hotel.distance}.`,
  highlights: [
    `${hotel.stars} Star category`,
    hotel.city,
    hotel.distance,
    "Umrah package ready",
  ],
}));

export function getHotelBySlug(slug) {
  const hotel = HOTELS.find((item) => item.slug === slug);
  if (!hotel) return null;

  return {
    ...hotel,
    contentHtml: buildHotelContent(hotel),
    faqs: buildFaqs(hotel),
    whyChoose: [
      {
        title: "Clear location",
        text: `${hotel.city} stay with distance guidance: ${hotel.distance}.`,
      },
      {
        title: "Package ready",
        text: `Fits ${hotel.categoryLabel} Umrah packages from Pakistan.`,
      },
      {
        title: "Family planning",
        text: "Compare room sharing and elder-friendly access before booking.",
      },
      {
        title: "Written quotes",
        text: "Request date-specific pricing with this hotel preference noted.",
      },
    ],
  };
}

export function getHotelsByCategory(slug) {
  if (slug === "makkah") {
    return HOTELS.filter((hotel) => hotel.city === "Makkah");
  }
  if (slug === "madinah") {
    return HOTELS.filter((hotel) => hotel.city === "Madinah");
  }
  if (slug === "luxury") {
    return HOTELS.filter(
      (hotel) => hotel.category === "luxury" || hotel.stars === "5",
    );
  }
  return HOTELS.filter((hotel) => hotel.category === slug || `${hotel.stars}-star` === slug);
}

export function getHotelCategory(slug) {
  const meta = HOTEL_CATEGORIES.find((item) => item.slug === slug);
  if (!meta) return null;
  const hotels = getHotelsByCategory(slug);
  return {
    type: "hotel-category",
    slug: meta.slug,
    seoSlug: `${meta.slug}-umrah-hotels`,
    href: meta.href,
    title: `${meta.title} for Umrah`,
    eyebrow: "Hotel category",
    heroTitle: `${meta.title} for Umrah from Pakistan`,
    description: meta.tagline,
    intro: `${meta.tagline} Browse ${hotels.length || "selected"} hotel options and request a package quote with your preferred stay.`,
    image: meta.image,
    fromPrice: null,
    hotels,
    tagline: meta.tagline,
    contentHtml: `
<p><strong>${meta.title}</strong> help Pakistani pilgrims shortlist Umrah stays by comfort level and location before locking a full package. Hotel choice affects walking distance, rest quality and total price — not the validity of Umrah rituals. A clear hotel shortlist also makes package comparisons fairer, because two offers with the same star label can feel very different once distance and room type are checked.</p>
<p>${meta.tagline} Travellers from Karachi, Lahore, Islamabad and other cities usually decide hotel level first, then duration, then airfare. Elders and first-timers should prioritise shorter walks around Haram or Masjid Nabawi even when the package costs a little more.</p>
<h2>How to compare ${meta.title.toLowerCase()}</h2>
<ul>
  <li>Confirm exact walking distance or shuttle plan</li>
  <li>Match room sharing to your group size</li>
  <li>Check Makkah and Madinah night split in the package</li>
  <li>Ask for the hotel name in writing before paying</li>
  <li>Compare breakfast timing, lifts and late check-in support</li>
</ul>
<p>Peak months such as Ramadan and December school holidays fill nearer hotels quickly. If your dates are fixed, shortlist two or three hotels from this category and request written quotes early. You can also browse complete <a href="/umrah">Umrah packages</a> and align hotel preference with economy, family, couple or 5 star styles.</p>
<p>Use the hotel cards on this page, open a detail page for FAQs and inclusions guidance, then send an enquiry with travel month, departure city and passenger count. For a wider shortlist across categories, return to the main <a href="/hotels">Umrah hotels</a> page and compare Makkah and Madinah options side by side.</p>
<blockquote><p>Star labels are only a starting point. Distance, room type and written inclusions decide real comfort for Pakistani Umrah groups.</p></blockquote>
`,
    faqs: [
      {
        q: `What should I expect from ${meta.title.toLowerCase()}?`,
        a: `${meta.tagline} Shortlist by walking distance, room sharing and how the hotel fits your Makkah–Madinah night split.`,
      },
      {
        q: `Are ${meta.title.toLowerCase()} good for Pakistani family groups?`,
        a: `Yes when room type and lifts are confirmed. Families usually compare quad/triple options and elder-friendly access before booking.`,
      },
      {
        q: `Do ${meta.title.toLowerCase()} change Umrah validity?`,
        a: "No. Rituals decide validity. This hotel band mainly changes comfort, distance and package cost.",
      },
      {
        q: `How many ${meta.title.toLowerCase()} are listed here?`,
        a: `This page currently highlights ${hotels.length || "selected"} options. Availability for your month can differ, so confirm the exact hotel on the quotation.`,
      },
      {
        q: `Can I mix ${meta.title.toLowerCase()} with another hotel level?`,
        a: "Yes. Many custom packages use one level in Makkah and another in Madinah when budget or walking needs differ.",
      },
      {
        q: `When should I book ${meta.title.toLowerCase()}?`,
        a: "Book earlier for Ramadan, December and peak school holidays — nearer properties in this band fill first.",
      },
      {
        q: "What must be written on the quote?",
        a: "Exact hotel name, distance or shuttle plan, room basis, night split and whether airfare is included for your city.",
      },
      {
        q: "How do I request a date-specific quote?",
        a: "Use the enquiry form with travel month, departure city, passengers and this hotel category preference.",
      },
    ],
    whyChoose: [
      {
        title: meta.title,
        text: meta.tagline,
      },
      {
        title: "Transparent shortlist",
        text: "Compare hotels before locking a full Umrah package.",
      },
      {
        title: "Distance first",
        text: "Prioritise walking comfort for elders and first-timers.",
      },
      {
        title: "Enquiry support",
        text: "Ask for a written quote with your preferred hotel named.",
      },
    ],
  };
}

export const HOTEL_MENU_LINKS = [
  { label: "All Hotels", href: "/hotels" },
  ...HOTELS.slice(0, 8).map((hotel) => ({
    label: hotel.name,
    href: `/hotels/${hotel.slug}`,
  })),
];
