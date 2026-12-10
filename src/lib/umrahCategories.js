import {
  CALENDAR_MONTHS,
  UMRAH_PACKAGES,
  formatPKR,
  getPackageDays,
  getPackageSlug,
} from "@/lib/packages";
import { CITY_PACKAGES, DURATION_PACKAGES } from "@/lib/homeSections";

function uniqueById(list) {
  const seen = new Set();
  return list.filter((pkg) => {
    if (seen.has(pkg.id)) return false;
    seen.add(pkg.id);
    return true;
  });
}

export function filterPackagesByDuration(days) {
  const n = Number(days);
  const exact = uniqueById(
    UMRAH_PACKAGES.filter((pkg) => getPackageDays(pkg) === n),
  );
  if (exact.length) return exact;

  // Show nearest durations so category pages are never empty.
  return uniqueById(
    [...UMRAH_PACKAGES]
      .map((pkg) => ({
        pkg,
        diff: Math.abs(getPackageDays(pkg) - n),
      }))
      .sort(
        (a, b) =>
          a.diff - b.diff || a.pkg.pricePerPerson - b.pkg.pricePerPerson,
      )
      .slice(0, 6)
      .map((item) => item.pkg),
  );
}

export function filterPackagesByCity(city) {
  const exact = uniqueById(
    UMRAH_PACKAGES.filter(
      (pkg) => pkg.departureCity.toLowerCase() === city.toLowerCase(),
    ),
  );
  if (exact.length) return exact;
  return uniqueById(
    [...UMRAH_PACKAGES]
      .sort((a, b) => a.pricePerPerson - b.pricePerPerson)
      .slice(0, 6),
  );
}

export function filterPackagesByMonth(monthValue) {
  return uniqueById(
    UMRAH_PACKAGES.filter((pkg) => pkg.travelMonth === monthValue),
  );
}

export function filterPackagesByStar(starLabel) {
  const needle = starLabel.toLowerCase().replace(/\s+/g, "");
  return uniqueById(
    UMRAH_PACKAGES.filter((pkg) =>
      String(pkg.hotelCategory || "")
        .toLowerCase()
        .replace(/\s+/g, "")
        .includes(needle.replace("-", "")),
    ),
  );
}

function startingPrice(packages, fallback) {
  if (!packages.length) return fallback;
  return Math.min(...packages.map((pkg) => pkg.pricePerPerson));
}

export const DURATION_CATEGORIES = DURATION_PACKAGES.map((item) => {
  const packages = filterPackagesByDuration(item.days);
  const from = startingPrice(packages, item.fromPrice);
  return {
    type: "duration",
    slug: item.id,
    seoSlug: `${item.days}-days-umrah-package`,
    href: `/${item.days}-days-umrah-package`,
    days: item.days,
    title: `${item.days} Days Umrah Package from Pakistan`,
    eyebrow: "Duration wise Umrah",
    heroTitle: `${item.days} Days Umrah Package Price from Pakistan`,
    description: `${item.tagline}. Compare ${item.days}-day Umrah packages from Pakistan with hotel distance, flights and clear starting prices.`,
    image: item.image,
    fromPrice: from,
    packages,
    intro: `A ${item.days}-day Umrah package is popular with Pakistani pilgrims who want a focused worship trip without a long leave. Starting prices commonly begin around ${formatPKR(from)} per person depending on city, hotel category and whether airfare is included.`,
    contentHtml: `
<p>Pakistani travellers often shortlist a <strong>${item.days} Days Umrah Package</strong> when leave days are limited or when they want a clear Makkah–Madinah night split. Prices vary by departure city, season and hotel walking distance from Haram.</p>
<h2>What to check in a ${item.days}-day package</h2>
<ul>
  <li>Makkah and Madinah night split and hotel distance</li>
  <li>Visa processing and Saudi ground transport</li>
  <li>Whether return airfare is included or quoted separately</li>
  <li>Room sharing (quad, triple or double) and meal plan</li>
</ul>
<h2>Who this duration suits</h2>
<p>${item.tagline}. Confirm flight timings carefully — shorter trips leave less buffer for delays. Always request a written quotation for your exact travel month before booking.</p>
<blockquote><p>Compare hotel distance first, then duration price. A slightly higher package with shorter walks often works better for elders.</p></blockquote>
`,
    faqs: [
      {
        q: `How much does a ${item.days}-day Umrah package cost from Pakistan?`,
        a: `Starting prices commonly begin around ${formatPKR(from)} per person. Final cost depends on city, hotel category, season and airfare.`,
      },
      {
        q: `Is ${item.days} days enough for a complete Umrah?`,
        a: `Yes for many Pakistani pilgrims when flights and transfers are timed well. Keep buffer for rest, prayer and airport delays — elders may prefer a slightly longer stay.`,
      },
      {
        q: `How are Makkah and Madinah nights usually split on a ${item.days}-day trip?`,
        a: `Operators vary the night split. Always confirm nights in each city on the quotation so walking plans and Ziyarat days stay realistic.`,
      },
      {
        q: `Does a ${item.days}-day package price include flights?`,
        a: "Some listings include return airfare; others quote flights separately for your dates and city. Confirm airline and baggage rules in writing.",
      },
      {
        q: `Who should choose a ${item.days}-day Umrah package?`,
        a: `${item.tagline} It suits travellers with fixed leave who still want clear hotel distance and transport details.`,
      },
      {
        q: `Can families travel on a ${item.days}-day package?`,
        a: "Yes. Confirm room sharing for children and elders, and ask whether connecting rooms or ground-floor options are available.",
      },
      {
        q: `What should I pack for a short ${item.days}-day itinerary?`,
        a: "Keep packing light: Ihram, comfortable sandals, unscented toiletries, medicines and documents. Shorter trips leave less time for shopping.",
      },
      {
        q: `How do I get a written quote for ${item.days} days?`,
        a: "Use the enquiry form with travel month, departure city and passenger count. Mention this duration so inclusions stay date-specific.",
      },
    ],
    whyChoose: [
      {
        title: "Clear trip length",
        text: `Plan leave around a fixed ${item.days}-day window with transparent hotel nights.`,
      },
      {
        title: "Price comparison",
        text: `Browse starting prices from about ${formatPKR(from)} and shortlist by city and hotel level.`,
      },
      {
        title: "Hotel distance focus",
        text: "See how far Makkah and Madinah hotels are from Haram and Masjid Nabawi.",
      },
      {
        title: "Enquire with details",
        text: "Send month, city and passengers to get a date-specific quotation.",
      },
    ],
  };
});

export const CITY_CATEGORIES = CITY_PACKAGES.map((item) => {
  const packages = filterPackagesByCity(item.city);
  const from = startingPrice(
    packages,
    packages[0]?.pricePerPerson || 178000,
  );
  return {
    type: "city",
    slug: item.id,
    seoSlug: `${item.id}-umrah-package`,
    href: `/${item.id}-umrah-package`,
    city: item.city,
    title: `Umrah Package from ${item.city}`,
    eyebrow: "City wise Umrah",
    heroTitle: `Umrah Package Price from ${item.city}`,
    description: `Compare Umrah packages departing from ${item.city} with clear hotel, flight and per-person starting prices.`,
    image: item.image,
    fromPrice: from,
    packages,
    intro: `Umrah packages from ${item.city} help pilgrims book departures closer to home. Starting prices often begin around ${formatPKR(from)} per person depending on duration, hotel category and season.`,
    contentHtml: `
<p>Booking an <strong>Umrah Package from ${item.city}</strong> reduces domestic travel stress and makes flight coordination easier for families. Always compare hotel distance, room sharing and whether airfare is included.</p>
<h2>Tips for ${item.city} departures</h2>
<ul>
  <li>Check airline options and transit vs direct flights</li>
  <li>Confirm Makkah/Madinah hotel distance before paying</li>
  <li>Ask for group vs private transport in Saudi</li>
  <li>Verify passport validity and Nusuk-related requirements</li>
</ul>
<h2>Price guidance</h2>
<p>Published starting prices from ${item.city} commonly begin near ${formatPKR(from)}. Ramadan and peak school holidays usually cost more. Request a written quote for your month and passenger count.</p>
<blockquote><p>City choice affects airfare more than rituals — compare ${item.city} flight quotes carefully against hotel comfort.</p></blockquote>
`,
    faqs: [
      {
        q: `What is the Umrah package price from ${item.city}?`,
        a: `Starting guidance is around ${formatPKR(from)} per person. Exact price depends on days, hotels and airfare for your dates.`,
      },
      {
        q: `Are flights from ${item.city} included in every package?`,
        a: `Some ${item.city} packages include return airfare; others quote flights separately. Confirm airline, baggage and date-change rules on the quotation.`,
      },
      {
        q: `Can families book Umrah from ${item.city}?`,
        a: `Yes. Family and couple room options are commonly available on ${item.city} departures — check sharing and hotel distance carefully.`,
      },
      {
        q: `Which durations are popular from ${item.city}?`,
        a: `Most travellers from ${item.city} shortlist 7 to 15 day plans. Longer stays help if elders need more rest between rituals.`,
      },
      {
        q: `Do ${item.city} departures cost more than other cities?`,
        a: "Airfare is the main city-driven difference. Hotel category and walking distance still decide a large part of the total.",
      },
      {
        q: `How early should ${item.city} groups book?`,
        a: "Book earlier for Ramadan, December and peak school holidays so nearer hotels and preferred flight timings stay available.",
      },
      {
        q: `What documents do ${item.city} travellers need?`,
        a: "Valid passports, photos and any Nusuk-related steps required for your dates. Keep soft copies offline for airport checks.",
      },
      {
        q: `How do I request a ${item.city} quotation?`,
        a: `Use the enquiry form, select your duration and note departure from ${item.city} with passenger count.`,
      },
    ],
    whyChoose: [
      {
        title: `${item.city} departures`,
        text: `Browse packages planned around flights and groups from ${item.city}.`,
      },
      {
        title: "Transparent pricing",
        text: `Starting from about ${formatPKR(from)} per person with clear inclusions listed.`,
      },
      {
        title: "Hotel clarity",
        text: "Know Makkah and Madinah hotel distance before you enquire.",
      },
      {
        title: "Flexible durations",
        text: "Shortlist 7 to 21+ day options based on leave and budget.",
      },
    ],
  };
});

export const MONTH_CATEGORIES = CALENDAR_MONTHS.map((item) => {
  const packages = filterPackagesByMonth(item.value);
  const from = startingPrice(packages, item.fromPrice);
  const slug = item.label.toLowerCase();
  return {
    type: "month",
    slug,
    seoSlug: `${slug}-umrah-package`,
    href: `/${slug}-umrah-package`,
    monthValue: item.value,
    monthLabel: item.label,
    title: `${item.label} Umrah Package from Pakistan`,
    eyebrow: "Month wise Umrah",
    heroTitle: `Umrah Package Price in ${item.label}`,
    description: `Compare Umrah packages for ${item.label} travel from Pakistan — duration, hotels and starting prices.`,
    image: item.image,
    fromPrice: from,
    packages,
    intro: `${item.label} Umrah travel from Pakistan often starts around ${formatPKR(from)} per person. Crowd levels, hotel rates and airfare shift by season — so compare duration and city carefully.`,
    contentHtml: `
<p><strong>${item.label} Umrah packages</strong> are searched by Pakistani pilgrims planning leave around school holidays, cooler weather or quieter months. Starting prices commonly begin near ${formatPKR(from)}.</p>
<h2>Booking tips for ${item.label}</h2>
<ul>
  <li>Book earlier if ${item.label} overlaps peak demand</li>
  <li>Compare hotel walking distance for elders</li>
  <li>Confirm whether airfare is included for your city</li>
  <li>Keep buffer days for flight delays when possible</li>
</ul>
<h2>What affects ${item.label} prices</h2>
<p>Hotel category, room sharing, duration and departure city change the final quote. Always confirm Makkah–Madinah nights and transport type in writing.</p>
<blockquote><p>Month price is a starting signal — hotel distance and airfare for your city decide the real total.</p></blockquote>
`,
    faqs: [
      {
        q: `How much is Umrah in ${item.label} from Pakistan?`,
        a: `Starting packages commonly begin around ${formatPKR(from)} per person. Confirm hotels and flights for your dates.`,
      },
      {
        q: `Is ${item.label} a good month for Umrah?`,
        a: `${item.label} can work well depending on weather preference and leave. Check crowd expectations and hotel availability early.`,
      },
      {
        q: `Do ${item.label} prices usually include airfare?`,
        a: "Not always. If the package is hotel/visa/transport focused, airfare may be quoted separately for your city and dates.",
      },
      {
        q: `How busy is Umrah travel in ${item.label}?`,
        a: `Demand shifts with school holidays and seasonal weather. Near-Haram hotels for ${item.label} fill faster when leave periods overlap.`,
      },
      {
        q: `What hotel level works best in ${item.label}?`,
        a: "Choose by walking needs, not month alone. Elders often benefit from nearer hotels even when ${item.label} rates are higher.",
      },
      {
        q: `Can I customise a ${item.label} package?`,
        a: `Yes. Share preferred duration, city and room type for a written ${item.label} quotation with exact hotel names.`,
      },
      {
        q: `When should I book for ${item.label}?`,
        a: `Earlier booking protects hotel distance and flight options — especially if ${item.label} overlaps peak demand.`,
      },
      {
        q: `How do I enquire for ${item.label} travel?`,
        a: `Use the enquiry form, mention ${item.label} as your travel month, and include passengers plus departure city.`,
      },
    ],
    whyChoose: [
      {
        title: `${item.label} timing`,
        text: `Align leave and school breaks with ${item.label} departures.`,
      },
      {
        title: "Seasonal pricing",
        text: `Compare starting prices from about ${formatPKR(from)} before you enquire.`,
      },
      {
        title: "City options",
        text: "Shortlist Karachi, Lahore, Islamabad and other departures.",
      },
      {
        title: "Clear next step",
        text: "Send passengers and preferred dates for a written quote.",
      },
    ],
  };
});

export const STAR_CATEGORIES = [
  {
    slug: "3-star",
    starLabel: "3 Star",
    title: "3 Star Umrah Package from Pakistan",
    eyebrow: "Hotel category",
    heroTitle: "3 Star Umrah Package Price from Pakistan",
    description:
      "Compare economy-friendly 3 star Umrah packages from Pakistan with clear hotel distance and starting prices.",
    image: "/images/packages/makkah-1.jpg",
    tagline: "Budget-friendly hotels with essential comfort",
  },
  {
    slug: "4-star",
    starLabel: "4 Star",
    title: "4 Star Umrah Package from Pakistan",
    eyebrow: "Hotel category",
    heroTitle: "4 Star Umrah Package Price from Pakistan",
    description:
      "Compare 4 star Umrah packages from Pakistan for balanced comfort, hotel distance and pricing.",
    image: "/images/packages/hotel-2.jpg",
    tagline: "Balanced comfort near Haram and Madinah",
  },
  {
    slug: "5-star",
    starLabel: "5 Star",
    title: "5 Star Umrah Package from Pakistan",
    eyebrow: "Hotel category",
    heroTitle: "5 Star Umrah Package Price from Pakistan",
    description:
      "Compare premium 5 star Umrah packages from Pakistan with nearer hotels and higher comfort.",
    image: "/images/packages/hotel-1.jpg",
    tagline: "Premium near-Haram comfort for a smoother stay",
  },
].map((item) => {
  const packages = filterPackagesByStar(item.starLabel);
  const from = startingPrice(packages, item.slug === "5-star" ? 325000 : 178000);
  return {
    type: "star",
    ...item,
    seoSlug: `${item.slug}-umrah-package`,
    href: `/${item.slug}-umrah-package`,
    fromPrice: from,
    packages,
    intro: `${item.starLabel} Umrah packages from Pakistan typically start around ${formatPKR(from)} per person. ${item.tagline}. Always verify exact hotel names and walking distance on the quotation.`,
    contentHtml: `
<p>A <strong>${item.starLabel} Umrah Package</strong> mainly changes hotel comfort and walking distance — not the validity of Umrah rituals. Starting prices commonly begin near ${formatPKR(from)}.</p>
<h2>What ${item.starLabel} usually means</h2>
<ul>
  <li>Hotel category and typical amenities</li>
  <li>Likely walking distance vs shuttle dependence</li>
  <li>Room options for families and couples</li>
  <li>Overall package comfort for elders</li>
</ul>
<h2>How to compare wisely</h2>
<p>Do not compare star rating alone. Check Makkah/Madinah distance, transport type, visa handling and whether airfare is included for your city.</p>
<blockquote><p>${item.tagline}. Confirm the exact hotel on your written quote — star labels can vary by operator.</p></blockquote>
`,
    faqs: [
      {
        q: `How much is a ${item.starLabel} Umrah package from Pakistan?`,
        a: `Starting guidance is around ${formatPKR(from)} per person. Season, city and airfare change the final amount.`,
      },
      {
        q: `Are ${item.starLabel} hotels always close to Haram?`,
        a: "Not always. Always check published walking distance or shuttle details for both Makkah and Madinah hotels.",
      },
      {
        q: "Is a higher star package more valid for Umrah?",
        a: "No. Umrah validity depends on correctly performing the rituals. Star rating mainly affects comfort and cost.",
      },
    ],
    whyChoose: [
      {
        title: `${item.starLabel} comfort`,
        text: item.tagline,
      },
      {
        title: "Transparent pricing",
        text: `Compare options starting near ${formatPKR(from)} per person.`,
      },
      {
        title: "Distance matters",
        text: "Review Makkah and Madinah hotel distance before you decide.",
      },
      {
        title: "City flexibility",
        text: "Shortlist departures from major Pakistani cities.",
      },
    ],
  };
});

export function getDurationCategory(slug) {
  return DURATION_CATEGORIES.find((item) => item.slug === slug) || null;
}

export function getCityCategory(slug) {
  return CITY_CATEGORIES.find((item) => item.slug === slug) || null;
}

export function getMonthCategory(slug) {
  return MONTH_CATEGORIES.find((item) => item.slug === slug) || null;
}

export function getStarCategory(slug) {
  return STAR_CATEGORIES.find((item) => item.slug === slug) || null;
}

export function filterPackagesByStyle(slug) {
  switch (slug) {
    case "economy":
      return uniqueById(
        UMRAH_PACKAGES.filter(
          (pkg) =>
            /economy/i.test(pkg.packageType || "") ||
            /3\s*star/i.test(pkg.hotelCategory || ""),
        ),
      );
    case "3-star":
      return filterPackagesByStar("3 Star");
    case "4-star":
      return filterPackagesByStar("4 Star");
    case "5-star":
      return filterPackagesByStar("5 Star");
    case "luxury":
      return uniqueById(
        UMRAH_PACKAGES.filter(
          (pkg) =>
            /luxury|premium/i.test(pkg.packageType || "") ||
            /5\s*star/i.test(pkg.hotelCategory || ""),
        ),
      );
    case "family":
    case "group":
      return uniqueById(
        UMRAH_PACKAGES.filter((pkg) =>
          /quad|triple/i.test(pkg.roomSharing || ""),
        ),
      );
    case "couple":
      return uniqueById(
        UMRAH_PACKAGES.filter((pkg) =>
          /double|twin/i.test(pkg.roomSharing || ""),
        ),
      );
    case "ramadan":
      return uniqueById(
        [...UMRAH_PACKAGES]
          .sort((a, b) => b.pricePerPerson - a.pricePerPerson)
          .slice(0, 8),
      );
    case "customized":
      return uniqueById(
        [...UMRAH_PACKAGES]
          .sort((a, b) => a.pricePerPerson - b.pricePerPerson)
          .slice(0, 8),
      );
    case "december":
      return filterPackagesByMonth("12");
    default:
      return [];
  }
}

function buildStyleCategory(meta) {
  const packages = filterPackagesByStyle(meta.slug);
  const from = startingPrice(packages, meta.fallbackPrice);
  return {
    type: "category",
    ...meta,
    seoSlug: `${meta.slug}-umrah-package`,
    href: `/${meta.slug}-umrah-package`,
    fromPrice: from,
    packages,
    intro: `${meta.heroTitle} commonly starts around ${formatPKR(from)} per person. ${meta.tagline}`,
    contentHtml: `
<p><strong>${meta.title}</strong> is one of the most searched Umrah package styles from Pakistan. Pilgrims shortlist this option when they want ${meta.shortFocus}. Published starting prices commonly begin near ${formatPKR(from)} per person, then move with travel month, departure city, hotel distance and whether return airfare is included.</p>
<p>Umrah rituals stay the same in every package category. What changes is comfort: Makkah and Madinah hotel walking distance, room sharing, transport type, meal plan and seasonal airfare. That is why comparing ${meta.title.toLowerCase()} options side by side helps families avoid last-minute surprises.</p>
<h2>Who this package style suits</h2>
<p>${meta.bestFor} First-timers should prioritise clear hotel names and night splits. Elders usually benefit from shorter walks even if the package costs a little more. Couples often prefer double rooms, while larger families look for quad or triple sharing with practical lobby access.</p>
<p>${meta.tips} Keep passport validity, Nusuk-related steps and flight buffers ready before you pay any deposit.</p>
<h2>What to check before booking</h2>
<ul>
  <li>Exact Makkah and Madinah hotel names and walking distance</li>
  <li>Room sharing for every passenger in your group</li>
  <li>Whether return airfare is included for your city</li>
  <li>Visa handling, Ziyarat and Saudi ground transport type</li>
  <li>Refund, date-change and hotel-substitution policy</li>
</ul>
<h2>How pricing usually works from Pakistan</h2>
<p>A lower sticker price can still become expensive if airfare is quoted separately or hotels are far from Haram. Ask for a written quotation that lists nights in Makkah, nights in Madinah, hotel category, room basis and transport. For ${meta.title.toLowerCase()}, starting guidance around ${formatPKR(from)} is only a signal — your final total depends on dates and passenger count.</p>
<p>Peak periods such as Ramadan, December school holidays and long weekends fill nearer hotels faster. Booking earlier protects both hotel choice and flight options from Karachi, Lahore, Islamabad and other cities.</p>
<h2>Practical booking tips</h2>
<p>Shortlist two or three packages on this page, compare hotel distance first, then room type, then price. If elders are travelling, do not choose the cheapest option only. A shuttle-dependent hotel can add fatigue after Tawaf and Sa’i.</p>
<p>When you enquire through UmrahPackagePrice.pk, share travel month, departure city, adults/children count and any hotel preference. We help you compare inclusions clearly so worship stays the focus.</p>
<blockquote><p>${meta.tagline} Confirm every inclusion in writing before you deposit money.</p></blockquote>
`,
    faqs: [
      {
        q: `How much does a ${meta.title} cost from Pakistan?`,
        a: `Starting guidance is around ${formatPKR(from)} per person. Season, city, hotel distance and airfare change the final amount.`,
      },
      {
        q: `Who is ${meta.title} best for?`,
        a: meta.bestFor,
      },
      {
        q: "What should I confirm before paying?",
        a: "Exact hotels, walking distance, night split, room type, transport, visa handling and whether airfare is included.",
      },
      {
        q: "Does package style change Umrah validity?",
        a: "No. Validity depends on correctly performing the rituals. Package style mainly affects comfort and cost.",
      },
      {
        q: "Can families and couples use the same category page?",
        a: "Yes for browsing, but room sharing differs. Families often need quad/triple rooms; couples usually prefer double rooms.",
      },
      {
        q: "Are flights always included?",
        a: "Not always. Some listings include return airfare; others quote flights separately for your dates and city.",
      },
      {
        q: "How early should I book?",
        a: "Book earlier for Ramadan, December and peak school holidays so hotel distance and flight options stay flexible.",
      },
      {
        q: "How do I get a written quote?",
        a: "Use the enquiry form with your month, city and passenger count. Mention this package style and any hotel preference.",
      },
    ],
    whyChoose: [
      {
        title: meta.title,
        text: meta.tagline,
      },
      {
        title: "Transparent pricing",
        text: `Compare options starting near ${formatPKR(from)} per person.`,
      },
      {
        title: "Hotel clarity",
        text: "See Makkah and Madinah hotel distance before you enquire.",
      },
      {
        title: "City flexibility",
        text: "Shortlist departures from major Pakistani cities.",
      },
    ],
  };
}

export const STYLE_CATEGORIES = [
  {
    slug: "economy",
    title: "Economy Umrah Package from Pakistan",
    eyebrow: "Package category",
    heroTitle: "Economy Umrah Package Price from Pakistan",
    description:
      "Compare budget-friendly Economy Umrah packages from Pakistan with clear hotels, flights and starting prices.",
    image: "/images/packages/makkah-1.jpg",
    tagline: "Affordable Umrah packages for a blessed journey.",
    shortFocus: "essential comfort on a controlled budget",
    tips: "Economy options usually use 3 star hotels and quad sharing. Confirm walking distance carefully if elders are travelling.",
    bestFor:
      "Budget-conscious pilgrims and groups who want clear essentials without premium hotel pricing.",
    fallbackPrice: 178000,
  },
  {
    slug: "3-star",
    title: "3 Star Umrah Package from Pakistan",
    eyebrow: "Hotel category",
    heroTitle: "3 Star Umrah Package Price from Pakistan",
    description:
      "Compare 3 star Umrah packages from Pakistan with reliable hotels, services and starting prices.",
    image: "/images/packages/madinah-1.jpg",
    tagline: "Comfortable stay with great value.",
    shortFocus: "value hotels with dependable service",
    tips: "3 star packages balance cost and comfort. Always check shuttle details if the hotel is not walking distance.",
    bestFor: "Pilgrims who want reliable comfort without 5 star pricing.",
    fallbackPrice: 178000,
  },
  {
    slug: "4-star",
    title: "4 Star Umrah Package from Pakistan",
    eyebrow: "Hotel category",
    heroTitle: "4 Star Umrah Package Price from Pakistan",
    description:
      "Compare 4 star Umrah packages from Pakistan for balanced comfort, hotel distance and pricing.",
    image: "/images/packages/hotel-2.jpg",
    tagline: "A perfect balance of comfort and value.",
    shortFocus: "mid-premium hotels and smoother logistics",
    tips: "4 star stays often work well for families who want better rooms without full luxury pricing.",
    bestFor: "Families and couples looking for comfort and value together.",
    fallbackPrice: 220000,
  },
  {
    slug: "5-star",
    title: "5 Star Umrah Package from Pakistan",
    eyebrow: "Hotel category",
    heroTitle: "5 Star Umrah Package Price from Pakistan",
    description:
      "Compare premium 5 star Umrah packages from Pakistan with nearer hotels and higher comfort.",
    image: "/images/packages/hotel-1.jpg",
    tagline: "Premium experience for your Umrah.",
    shortFocus: "near-Haram comfort and premium service",
    tips: "5 star packages help elders with shorter walks. Confirm exact hotel names on the quotation.",
    bestFor: "Pilgrims who prioritise hotel location, privacy and service level.",
    fallbackPrice: 325000,
  },
  {
    slug: "luxury",
    title: "Luxury Umrah Package from Pakistan",
    eyebrow: "Package category",
    heroTitle: "Luxury Umrah Package Price from Pakistan",
    description:
      "Compare luxury and premium Umrah packages from Pakistan with exclusive hotels and comfort.",
    image: "/images/packages/makkah-2.jpg",
    tagline: "The ultimate Umrah experience with luxury.",
    shortFocus: "premium hotels and exclusive service levels",
    tips: "Luxury packages often combine nearer hotels, better rooms and private transport options.",
    bestFor: "Travellers who want maximum comfort and quieter stays.",
    fallbackPrice: 325000,
  },
  {
    slug: "family",
    title: "Family Umrah Package from Pakistan",
    eyebrow: "Package category",
    heroTitle: "Family Umrah Package Price from Pakistan",
    description:
      "Compare family-friendly Umrah packages from Pakistan with suitable sharing, hotels and support.",
    image: "/images/packages/pkg-4.jpg",
    tagline: "Special packages for families.",
    shortFocus: "family sharing, spacious stays and group-friendly planning",
    tips: "Family packages usually prefer quad/triple sharing and hotels that work for elders and children.",
    bestFor: "Parents, elders and larger family groups travelling together.",
    fallbackPrice: 198000,
  },
  {
    slug: "couple",
    title: "Couple Umrah Package from Pakistan",
    eyebrow: "Package category",
    heroTitle: "Couple Umrah Package Price from Pakistan",
    description:
      "Compare couple Umrah packages from Pakistan with private double rooms and calmer itineraries.",
    image: "/images/packages/madinah-2.jpg",
    tagline: "A spiritual journey together.",
    shortFocus: "private double-room comfort for two travellers",
    tips: "Couple packages usually use double sharing. Confirm room type and hotel distance before booking.",
    bestFor: "Couples who want privacy and a calmer travel pace.",
    fallbackPrice: 250000,
  },
  {
    slug: "group",
    title: "Group Umrah Package from Pakistan",
    eyebrow: "Package category",
    heroTitle: "Group Umrah Package Price from Pakistan",
    description:
      "Compare group Umrah packages from Pakistan for mosques, communities and large family departures.",
    image: "/images/packages/pkg-7.jpg",
    tagline: "Shared departures with guided support.",
    shortFocus: "coordinated transport, shared rooms and group-friendly planning",
    tips: "Group packages work best when leader contacts, meeting points and hotel distances are confirmed early.",
    bestFor: "Mosque groups, community tours and large families travelling together.",
    fallbackPrice: 198000,
  },
  {
    slug: "ramadan",
    title: "Ramadan Umrah Package from Pakistan",
    eyebrow: "Seasonal package",
    heroTitle: "Ramadan Umrah Package Price from Pakistan",
    description:
      "Compare Ramadan Umrah packages from Pakistan for Ashra travel with seasonal hotel planning.",
    image: "/images/packages/makkah-1.jpg",
    tagline: "Blessed nights with seasonal planning.",
    shortFocus: "Ramadan timing, nearer hotels and earlier booking discipline",
    tips: "Ramadan fills near-Haram hotels quickly. Book early and confirm exact Ashra dates in writing.",
    bestFor: "Pilgrims targeting first, middle or last Ashra with clear seasonal expectations.",
    fallbackPrice: 325000,
  },
  {
    slug: "customized",
    title: "Customized Umrah Package from Pakistan",
    eyebrow: "Package category",
    heroTitle: "Customized Umrah Package Quote from Pakistan",
    description:
      "Build a customized Umrah package from Pakistan around your dates, city, hotels and room basis.",
    image: "/images/packages/pkg-8.jpg",
    tagline: "Your dates, hotels and room plan — quoted clearly.",
    shortFocus: "flexible dates, hotel distance and passenger-specific planning",
    tips: "Share month, city, passengers and hotel preference for a written quote within 24 hours.",
    bestFor: "Travellers who need flexible dates, mixed hotel levels or special room arrangements.",
    fallbackPrice: 198000,
  },
  {
    slug: "december",
    title: "December Umrah Package from Pakistan",
    eyebrow: "Seasonal package",
    heroTitle: "December Umrah Package Price from Pakistan",
    description:
      "Compare December Umrah packages from Pakistan for school holidays and milder weather travel.",
    image: "/images/packages/hotel-2.jpg",
    tagline: "Holiday-season Umrah with earlier booking.",
    shortFocus: "school-break timing, family rooms and early hotel booking",
    tips: "December demand rises with school holidays. Confirm hotel distance and flights early.",
    bestFor: "Families planning Umrah around December leave and school breaks.",
    fallbackPrice: 210000,
  },
].map(buildStyleCategory);

export function getStyleCategory(slug) {
  return STYLE_CATEGORIES.find((item) => item.slug === slug) || null;
}

export function packagesToCards(packages) {
  return packages.map((pkg) => ({
    ...pkg,
    href: `/packages/${getPackageSlug(pkg)}`,
  }));
}
