function formatPKR(value) {
  return `PKR ${Number(value || 0).toLocaleString("en-PK")}`;
}

export function buildDurationFaqs({ days, fromPrice, tagline }) {
  return [
    {
      q: `What is a typical ${days}-day Umrah budget from Pakistan?`,
      a: `Many ${days}-day plans start near ${formatPKR(fromPrice)} per person. Airfare month, hotel distance and room sharing move the total up or down.`,
    },
    {
      q: `Can elders manage a ${days}-day itinerary?`,
      a: `Yes if hotels are nearer and flight buffers are realistic. ${tagline || "Confirm walking distance before you lock leave days."}`,
    },
    {
      q: `How should Makkah and Madinah nights look on ${days} days?`,
      a: `Operators split nights differently. Ask for the exact night count in each city so Ziyarat and rest days stay practical.`,
    },
    {
      q: `Are return flights always inside a ${days}-day package price?`,
      a: `Sometimes yes, sometimes quoted separately for your city and dates. Confirm airline and baggage on the written offer.`,
    },
    {
      q: `What packing approach works for ${days} days?`,
      a: `Travel light: Ihram, medicines, unscented toiletries and documents. Short trips leave little time for shopping.`,
    },
    {
      q: `How do I enquire for exactly ${days} days?`,
      a: `Send travel month, departure city and passengers, and mention this duration so hotels and flights match your leave.`,
    },
  ];
}

export function buildCityFaqs({ city, fromPrice }) {
  return [
    {
      q: `What do Umrah packages from ${city} usually start at?`,
      a: `Guidance often begins around ${formatPKR(fromPrice)} per person. Your month, hotel band and whether airfare is included change the final figure.`,
    },
    {
      q: `Should I always book flights from ${city} inside the package?`,
      a: `Only if the written quote includes airline, baggage and date-change rules. Land-only plans can work when you prefer separate tickets.`,
    },
    {
      q: `Which trip lengths sell most from ${city}?`,
      a: `Most ${city} groups shortlist 7–15 day plans. Longer stays help when elders need more rest between rituals.`,
    },
    {
      q: `Do ${city} tickets make packages more expensive than other cities?`,
      a: `Airfare is the main city-driven gap. Hotel distance and room sharing still decide a large share of comfort and cost.`,
    },
    {
      q: `Can family groups depart from ${city} together?`,
      a: `Yes. Confirm quad/triple rooms, child ages and whether connecting rooms are possible before deposit.`,
    },
    {
      q: `How early should ${city} travellers book?`,
      a: `Book earlier for Ramadan, December and school holidays so ${city} flight seats and nearer hotels stay available.`,
    },
  ];
}

export function buildMonthFaqs({ monthLabel, fromPrice }) {
  return [
    {
      q: `How much is Umrah in ${monthLabel} from Pakistan?`,
      a: `Starting offers commonly begin near ${formatPKR(fromPrice)} per person. Confirm hotel names and airfare for your exact ${monthLabel} dates.`,
    },
    {
      q: `Is ${monthLabel} crowded for Umrah?`,
      a: `Crowd level depends on school holidays and seasonal demand. Near-Haram hotels for ${monthLabel} fill faster when leave periods overlap.`,
    },
    {
      q: `Should I book ${monthLabel} hotels earlier?`,
      a: `Yes if you want shorter walks. Peak ${monthLabel} windows reward earlier deposits for better distance options.`,
    },
    {
      q: `Does ${monthLabel} pricing include flights automatically?`,
      a: `Not always. Some quotes are hotel + visa + transport only, with ${monthLabel} airfare added for your city.`,
    },
    {
      q: `What hotel level works in ${monthLabel}?`,
      a: `Choose by walking needs, not month alone. Elders often benefit from nearer hotels even when ${monthLabel} rates are higher.`,
    },
    {
      q: `How do I enquire for ${monthLabel} travel?`,
      a: `Use the form, mention ${monthLabel}, and include departure city plus passenger count for a date-specific reply.`,
    },
  ];
}

export function buildStarFaqs({ starLabel, fromPrice, tagline }) {
  return [
    {
      q: `What does a ${starLabel} Umrah package usually cost?`,
      a: `Many start near ${formatPKR(fromPrice)} per person. Season, city and exact hotel distance still move the total.`,
    },
    {
      q: `Are ${starLabel} hotels always walking distance?`,
      a: `No. Always check published metres or shuttle notes for both Makkah and Madinah properties.`,
    },
    {
      q: `Does ${starLabel} make Umrah more valid?`,
      a: `No. Rituals decide validity. ${starLabel} mainly changes comfort, privacy and walking effort.`,
    },
    {
      q: `Who should choose ${starLabel} packages?`,
      a: tagline ||
        `${starLabel} suits travellers who want clearer comfort and are ready to verify exact hotel names in writing.`,
    },
    {
      q: `Can I mix ${starLabel} in one city and another band in the other?`,
      a: `Often yes. Many custom plans use different hotel levels in Makkah and Madinah when budget or walking needs differ.`,
    },
    {
      q: `What must appear on a ${starLabel} quotation?`,
      a: `Exact hotel names, night split, room basis, transport type and whether return airfare is included for your city.`,
    },
  ];
}

export function buildStyleFaqs({ title, fromPrice, bestFor, tagline }) {
  return [
    {
      q: `How much does ${title} usually cost?`,
      a: `Starting guidance is around ${formatPKR(fromPrice)} per person. Your month, city and hotel distance change the final amount.`,
    },
    {
      q: `Who is ${title} best for?`,
      a: bestFor || tagline || "Travellers who want this package style with clear hotel and flight notes.",
    },
    {
      q: `What is different about this package style?`,
      a: tagline ||
        "Style changes room sharing, hotel comfort and group logistics — not the core Umrah rituals.",
    },
    {
      q: `Are flights included in every listing?`,
      a: `Not always. Confirm whether return airfare for your city is inside the price or quoted separately.`,
    },
    {
      q: `What should families vs couples check here?`,
      a: `Families usually confirm quad/triple rooms and child ages; couples usually request double rooms and quieter floors.`,
    },
    {
      q: `How do I get a written quote for this style?`,
      a: `Send month, city, passengers and mention this package style plus any hotel distance preference.`,
    },
  ];
}

export function buildHotelCategoryFaqs({ title, tagline, hotelCount }) {
  const label = title?.toLowerCase?.() || "these hotels";
  return [
    {
      q: `What should I expect from ${label}?`,
      a: `${tagline} Shortlist by walking distance, room sharing and how the stay fits your night split.`,
    },
    {
      q: `How many ${label} are shown on this page?`,
      a: `This page highlights ${hotelCount || "selected"} options. Availability for your month can differ, so confirm the exact hotel on the quote.`,
    },
    {
      q: `Are ${label} suitable for elders?`,
      a: `They can be, when lifts, room floor and walking distance are confirmed. Prefer shorter walks even if the package costs more.`,
    },
    {
      q: `Can I mix this hotel band with another level?`,
      a: `Yes. Many packages use one band in Makkah and another in Madinah when budget or walking needs differ.`,
    },
    {
      q: `When do ${label} sell out?`,
      a: `Ramadan, December and peak school holidays fill nearer properties first — book earlier for those windows.`,
    },
    {
      q: `How do I request a quote for this hotel category?`,
      a: `Share travel month, departure city, passengers and this hotel category preference in the enquiry form.`,
    },
  ];
}

export function buildHotelFaqs(hotel) {
  const near =
    /haram|nabawi|clock|adjacent|0\.|walking/i.test(hotel.distance || "") ||
    Number(hotel.stars) >= 5;

  return [
    {
      q: `Where is ${hotel.name} for Umrah stays?`,
      a: `${hotel.name} is in ${hotel.city}, commonly listed as ${hotel.distance}. Confirm the tower/entrance on your voucher.`,
    },
    {
      q: `Is ${hotel.name} a ${hotel.stars}-star stay?`,
      a: `It is presented as a ${hotel.categoryLabel || `${hotel.stars} Star`} Umrah hotel. Still verify the exact contracted property name before deposit.`,
    },
    {
      q: near
        ? `Does the location of ${hotel.name} reduce walking fatigue?`
        : `Will I need a shuttle from ${hotel.name}?`,
      a: near
        ? `Many pilgrims choose it for shorter walks around ${hotel.city}. Still confirm the published distance for your room block.`
        : `Some stays rely on shuttle or package transport. Ask for frequency, last ride timing and meeting point in writing.`,
    },
    {
      q: `Which room types work at ${hotel.name}?`,
      a: `Quad, triple and double sharing are common on Pakistan packages. Couples usually prefer double; families often choose quad or triple.`,
    },
    {
      q: `Can I request ${hotel.name} inside a custom package?`,
      a: `Yes. Send month, city and passengers and ask for a written quote with “${hotel.name}” preferred.`,
    },
    {
      q: `What if the operator substitutes another hotel?`,
      a: `Ask for the replacement name, distance and room basis immediately. Do not accept a vague “similar hotel” note.`,
    },
  ];
}

export function buildPackageFaqs(pkg, days) {
  return [
    {
      q: `How much is “${pkg.title}” from ${pkg.departureCity}?`,
      a: `This listing starts from ${formatPKR(pkg.pricePerPerson)} per person for a ${days}-day plan. Month, room sharing and locked airfare can change the total.`,
    },
    {
      q: `Which hotels are planned on this ${days}-day package?`,
      a: `Makkah: ${pkg.makkahHotel} (${pkg.makkahDistance}). Madinah: ${pkg.madinahHotel} (${pkg.madinahDistance}). Confirm towers and night split on the quote.`,
    },
    {
      q: `What does the flight note “${pkg.flight}” mean?`,
      a: `It describes how airfare is presented for ${pkg.departureCity}. Always lock airline, baggage and date-change rules in writing.`,
    },
    {
      q: `What room sharing is used on this ${pkg.packageType} package?`,
      a: `Commonly ${pkg.roomSharing || "sharing"} under ${pkg.hotelCategory} hotels. Couples can request double rooms where available.`,
    },
    {
      q: `Who should choose this ${pkg.packageType} option?`,
      a: `Travellers from ${pkg.departureCity} who want a clear ${days}-day plan with ${pkg.hotelCategory} comfort and transparent hotel distances.`,
    },
    {
      q: `How do I request this exact package?`,
      a: `Use the enquiry form with your month and passengers, and note “${pkg.title} from ${pkg.departureCity}”.`,
    },
  ];
}

const GUIDE_FAQS = {
  "how-to-perform-umrah-step-by-step": [
    {
      q: "Can Umrah rituals be finished in one day?",
      a: "Yes for many pilgrims when crowds are manageable. Keep buffer for prayer, rest and Halq/Taqsir.",
    },
    {
      q: "Do women from Pakistan need a Mahram for Umrah?",
      a: "Saudi rules can update. Confirm the latest women-travel requirement with your operator before booking.",
    },
    {
      q: "Is perfume allowed in Ihram?",
      a: "No. Avoid scented soap, oil and perfume until Umrah is complete.",
    },
    {
      q: "Does package price change ritual validity?",
      a: "No. Correct rituals decide validity. Price mainly follows flights, hotels and sharing.",
    },
    {
      q: "Should Madinah come before or after Makkah?",
      a: "Both sequences are common. Follow flight routes and the written itinerary, then verify both hotel locations.",
    },
  ],
  "umrah-vs-hajj-difference": [
    {
      q: "Is Umrah obligatory like Hajj?",
      a: "Hajj is obligatory once for those who can afford it. Umrah is a sunnah worship that can be performed any time of year.",
    },
    {
      q: "Which trip is usually shorter for Pakistanis?",
      a: "Umrah packages are typically shorter (about 7–21 days). Hajj follows fixed seasonal dates and a longer ritual schedule.",
    },
    {
      q: "Can I do Umrah in Hajj season without doing Hajj?",
      a: "Rules and permits change by season. Confirm the latest Saudi entry and ritual status with your operator.",
    },
    {
      q: "Does hotel star matter more for Hajj or Umrah?",
      a: "Walking comfort matters in both. For Umrah, distance often decides daily energy because trips are shorter and denser.",
    },
    {
      q: "Where should I compare Umrah options after this guide?",
      a: "Open duration and city package pages, then enquire with month and passenger count for a written quote.",
    },
  ],
  "best-time-to-perform-umrah": [
    {
      q: "Which months feel cooler for Pakistani pilgrims?",
      a: "Winter months are usually milder. Summer is hotter and may need nearer hotels plus stricter hydration plans.",
    },
    {
      q: "Is Ramadan always the best spiritual time?",
      a: "Many prefer Ramadan for worship, but hotels and flights cost more and fill earlier — book with buffer.",
    },
    {
      q: "Do school holidays raise Umrah prices?",
      a: "Yes. December and long school breaks often push demand for family rooms and nearer stays.",
    },
    {
      q: "What if my leave is fixed to one month only?",
      a: "Filter by that month page first, then compare hotel distance and whether airfare is included for your city.",
    },
    {
      q: "How early should I book a peak month?",
      a: "As soon as leave is approved — peak months reward earlier deposits for better walking distance.",
    },
  ],
  "umrah-packages-cost-guide": [
    {
      q: "Why do published Umrah prices differ so much?",
      a: "Airfare, hotel distance, room sharing, duration and month create most of the gap — not ritual differences.",
    },
    {
      q: "What is usually excluded from a low sticker price?",
      a: "Sometimes return flights, double-room upgrade, tips or a nearer hotel. Read the quotation line by line.",
    },
    {
      q: "How should families estimate a realistic total?",
      a: "Multiply per-person package price by travellers, then add likely double-room or child supplements if needed.",
    },
    {
      q: "Does a cheaper package reduce Umrah validity?",
      a: "No. Validity depends on rituals. Cheap packages mainly trade comfort and hotel distance.",
    },
    {
      q: "What must every cost quote list?",
      a: "Hotel names, nights, room basis, transport, visa handling and whether flights are included for your city.",
    },
  ],
  "umrah-checklist-what-to-pack": [
    {
      q: "What are the must-pack items for Ihram?",
      a: "Men: Ihram sheets and belt. Everyone: unscented soap, sandals, medicines, documents and a small prayer mat if useful.",
    },
    {
      q: "Can I pack perfume for after Umrah?",
      a: "Yes, but keep it sealed until Ihram ends. Do not use scented products during Ihram.",
    },
    {
      q: "How much medicine should I carry?",
      a: "Bring personal prescriptions plus basic flu, allergy and digestive medicines. Label everything clearly.",
    },
    {
      q: "Do shorter packages need less luggage?",
      a: "Usually yes. 7–10 day trips work better with cabin-friendly packing and less shopping load.",
    },
    {
      q: "Should packing change for elders?",
      a: "Yes — add support sandals, a compact umbrella, electrolyte sachets and any mobility aids approved by your airline.",
    },
  ],
  "umrah-for-first-timers": [
    {
      q: "What confuses first-timers most?",
      a: "Ihram rules, crowd movement in Tawaf and unclear hotel distance. A written itinerary reduces stress.",
    },
    {
      q: "Should first-timers avoid economy packages?",
      a: "Not always. Choose clear hotel names and realistic walking plans over marketing labels.",
    },
    {
      q: "How many days are comfortable for a first Umrah?",
      a: "Many first-timers prefer 10–14 days for rest between rituals, though shorter trips work with good flight timing.",
    },
    {
      q: "Do I need a guide in Haram?",
      a: "Not required, but group leaders help with meeting points. Learn the basic ritual order before you travel.",
    },
    {
      q: "What should I confirm before my first deposit?",
      a: "Hotels, night split, transport type, visa steps and whether return flights are included.",
    },
  ],
  "umrah-dua-guide": [
    {
      q: "Is there one fixed dua for every Tawaf step?",
      a: "No. Prescribed phrases help, but sincere personal duas in any language are welcome.",
    },
    {
      q: "What should I recite after entering Ihram?",
      a: "Make niyyah for Umrah and recite Talbiyah regularly until Tawaf begins.",
    },
    {
      q: "Can I read duas from my phone?",
      a: "Yes if it helps concentration. Keep movement safe and avoid blocking pathways.",
    },
    {
      q: "Should women and men use different dua lists?",
      a: "Core meanings are shared. Personal duas can reflect each pilgrim’s needs and family.",
    },
    {
      q: "How does this guide connect to packages?",
      a: "Duas support worship focus; packages decide hotel distance and rest — compare both before you enquire.",
    },
  ],
  "choosing-umrah-travel-agency-pakistan": [
    {
      q: "What is the first red flag in an agency offer?",
      a: "Missing hotel names, vague “similar hotel” language, or pressure to pay without a written quotation.",
    },
    {
      q: "Should I compare only the cheapest agency?",
      a: "No. Compare inclusions, hotel distance, refund rules and response clarity alongside price.",
    },
    {
      q: "What documents should an agency share early?",
      a: "Draft itinerary, hotel list, flight note, visa process overview and payment schedule.",
    },
    {
      q: "How many quotes should I collect?",
      a: "Two or three written quotes with the same month and passenger count make comparison fair.",
    },
    {
      q: "When is it safe to pay a deposit?",
      a: "After hotel names, nights, room basis and airfare terms are written clearly for your dates.",
    },
  ],
  "what-is-umrah-complete-guide": [
    {
      q: "What is Umrah in simple terms?",
      a: "Umrah is a pilgrimage to Makkah involving Ihram, Tawaf, Sa’i and Halq/Taqsir, allowed throughout the year.",
    },
    {
      q: "How is Umrah different from a holiday?",
      a: "The purpose is worship. Hotels and flights support comfort — they do not replace ritual sincerity.",
    },
    {
      q: "Can children perform Umrah?",
      a: "Yes with guardians. Confirm child room sharing, passport validity and practical walking plans.",
    },
    {
      q: "Do I need Madinah for Umrah to be valid?",
      a: "Umrah rituals centre on Makkah. Madinah is deeply recommended for ziyarah but is not part of the Umrah pillars.",
    },
    {
      q: "What should I do after reading this overview?",
      a: "Shortlist duration and city pages, then enquire with month and passengers for a clear package quote.",
    },
  ],
  "how-to-wear-ihram": [
    {
      q: "When should men wear Ihram sheets?",
      a: "Before crossing the Miqat in the state of Ihram, following your flight or land route instructions.",
    },
    {
      q: "What do women wear for Ihram?",
      a: "Modest everyday clothing without Ihram-prohibited perfume. Face covering style must follow current Ihram rulings you follow.",
    },
    {
      q: "Can I change Ihram clothes if they get dirty?",
      a: "Yes, replace with clean Ihram while keeping the state of Ihram and its restrictions.",
    },
    {
      q: "Are sandals allowed in Ihram?",
      a: "Yes — comfortable sandals that follow Ihram guidelines are practical for Tawaf and Sa’i.",
    },
    {
      q: "Does hotel distance affect Ihram day?",
      a: "A nearer hotel helps you rest after rituals, but Ihram rules stay the same regardless of star rating.",
    },
  ],
  "umrah-duas-arabic-urdu-english": [
    {
      q: "Do I must memorise Arabic duas?",
      a: "Helpful, not mandatory. Understanding and sincerity matter; Urdu or English personal duas are accepted.",
    },
    {
      q: "Which dua should I prioritise first?",
      a: "Talbiyah after Ihram, then short authentic phrases you can recite calmly in crowd.",
    },
    {
      q: "Can a group recite together?",
      a: "Soft personal recitation is better in crowded areas so others can focus too.",
    },
    {
      q: "Should I carry a printed dua booklet?",
      a: "Optional. A small booklet or offline phone list helps first-timers without blocking walkways.",
    },
    {
      q: "How do duas relate to package choice?",
      a: "They support focus; packages decide energy via hotel distance — prepare both before travel.",
    },
  ],
  "umrah-rules-requirements-2026": [
    {
      q: "What documents do Pakistani pilgrims usually need?",
      a: "Valid passport, required permits/visa process, bookings and any operator forms for 2026 travel rules.",
    },
    {
      q: "Do requirements change during the year?",
      a: "Yes. Always re-check Saudi and operator updates close to your month before paying the balance.",
    },
    {
      q: "Is vaccination still relevant?",
      a: "Follow the latest official health requirements shared for your travel window and airline.",
    },
    {
      q: "Can rules differ for women travellers?",
      a: "They can. Confirm Mahram / women-travel conditions with your operator for your dates.",
    },
    {
      q: "What should the agency put in writing?",
      a: "Visa handling steps, hotel names, flights note, and what happens if regulations change before departure.",
    },
  ],
  "complete-umrah-guide-a-to-z-2026": [
    {
      q: "What order should I plan Umrah in?",
      a: "Dates and leave → city → duration → hotel distance → written quote → packing and ritual revision.",
    },
    {
      q: "How detailed should my itinerary be?",
      a: "Enough to show night split, hotel names, transport type and flight timing with buffers.",
    },
    {
      q: "Where do most A-to-Z plans fail?",
      a: "Vague hotel substitutions and unclear airfare. Fix those two lines before deposit.",
    },
    {
      q: "Should I book Madinah nights in the same package?",
      a: "Usually yes for simpler logistics, unless you have a clear self-managed reason to split bookings.",
    },
    {
      q: "What is the last check before flying?",
      a: "Vouchers, hotel names, meeting points, passport validity and Ihram timing for your route.",
    },
  ],
  "umrah-health-tips": [
    {
      q: "What are the biggest physical risks on Umrah?",
      a: "Heat, dehydration, long walks and crowd fatigue. Nearer hotels and paced rituals help.",
    },
    {
      q: "How much water should I plan for?",
      a: "Sip regularly, especially before Tawaf and Sa’i. Carry a bottle and use Zamzam points wisely.",
    },
    {
      q: "Do elders need a different hotel strategy?",
      a: "Yes — prioritise shorter walks and lift access even when the package costs more.",
    },
    {
      q: "Can I perform Umrah with a medical condition?",
      a: "Ask your doctor first, carry prescriptions, and tell your operator about mobility needs early.",
    },
    {
      q: "Does a premium hotel replace health prep?",
      a: "No. Better distance helps, but medicines, rest and hydration still matter every day.",
    },
  ],
  "economy-vs-5-star-umrah-packages": [
    {
      q: "Do economy and 5-star packages share the same rituals?",
      a: "Yes. Rituals are the same. The difference is hotel comfort, walking distance and trip cost.",
    },
    {
      q: "When is economy the smarter choice?",
      a: "When hotel names are still clear, walking is manageable for your group, and airfare terms are honest.",
    },
    {
      q: "When is 5-star worth the extra spend?",
      a: "When elders or first-timers need shorter walks, quieter rooms or more reliable rest between prayers.",
    },
    {
      q: "Can I mix economy and 5-star cities?",
      a: "Often yes — for example a nearer Makkah hotel with a simpler Madinah stay, if written clearly.",
    },
    {
      q: "How should I compare the two quotes?",
      a: "Line up hotel names, distances, room basis and airfare. Ignore labels until those four match.",
    },
  ],
};

export function getGuideFaqs(slug, fallbackTitle = "this guide") {
  if (GUIDE_FAQS[slug]) return GUIDE_FAQS[slug];
  return [
    {
      q: `How should I use “${fallbackTitle}” with package pages?`,
      a: "Take the key tips here, then shortlist packages by month, city or hotel distance and request a written quote.",
    },
    {
      q: "Does reading guides replace a quotation?",
      a: "No. Guides prepare you; a written quote still confirms hotels, nights, transport and flights.",
    },
    {
      q: "What details should I send after reading?",
      a: "Travel month, departure city, passenger count and any hotel or duration preference from this guide.",
    },
    {
      q: "Where do I compare prices next?",
      a: "Open Umrah package and hotel pages, shortlist two options, then enquire with your dates.",
    },
  ];
}
