import { buildPackageFaqs } from "@/lib/pageFaqs";

export const CALENDAR_MONTHS = [
  { value: "01", label: "January", short: "Jan", fromPrice: 178000, image: "/images/packages/makkah-1.jpg" },
  { value: "02", label: "February", short: "Feb", fromPrice: 185000, image: "/images/packages/madinah-1.jpg" },
  { value: "03", label: "March", short: "Mar", fromPrice: 198000, image: "/images/packages/makkah-3.jpg" },
  { value: "04", label: "April", short: "Apr", fromPrice: 172000, image: "/images/packages/pkg-1.jpg" },
  { value: "05", label: "May", short: "May", fromPrice: 168000, image: "/images/packages/makkah-4.jpg" },
  { value: "06", label: "June", short: "Jun", fromPrice: 210000, image: "/images/packages/madinah-2.jpg" },
  { value: "07", label: "July", short: "Jul", fromPrice: 225000, image: "/images/packages/hotel-1.jpg" },
  { value: "08", label: "August", short: "Aug", fromPrice: 205000, image: "/images/packages/makkah-night.jpg" },
  { value: "09", label: "September", short: "Sep", fromPrice: 188000, image: "/images/packages/makkah-1.jpg" },
  { value: "10", label: "October", short: "Oct", fromPrice: 175000, image: "/images/packages/madinah-1.jpg" },
  { value: "11", label: "November", short: "Nov", fromPrice: 182000, image: "/images/packages/makkah-3.jpg" },
  { value: "12", label: "December", short: "Dec", fromPrice: 195000, image: "/images/packages/pkg-1.jpg" },
];

/** @deprecated use CALENDAR_MONTHS */
export const PACKAGE_MONTHS = [
  { label: "All Months", value: "all" },
  ...CALENDAR_MONTHS.map((m) => ({ label: m.label, value: m.value })),
];

export const UMRAH_PACKAGES = [
  {
    id: "jan-eco",
    title: "7 Days Economy Umrah Package from Karachi",
    image: "/images/packages/makkah-1.jpg",
    pricePerPerson: 178000,
    duration: "7 Days / 6 Nights",
    hotelCategory: "3 Star",
    roomSharing: "Quad Sharing",
    departureCity: "Karachi",
    packageType: "Economy",
    travelMonth: "01",
    travelMonthLabel: "January",
    makkahHotel: "Al Kiswah Inn",
    makkahDistance: "650m from Haram",
    madinahHotel: "Anwar Al Madinah",
    madinahDistance: "400m from Masjid Nabawi",
    flight: "PIA direct · Karachi → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Ziarat"],
  },
  {
    id: "jan-prem",
    title: "12 Days Premium Umrah Package from Islamabad",
    image: "/images/packages/hotel-1.jpg",
    pricePerPerson: 325000,
    duration: "12 Days / 11 Nights",
    hotelCategory: "4 Star",
    roomSharing: "Double Sharing",
    departureCity: "Islamabad",
    packageType: "Premium",
    travelMonth: "01",
    travelMonthLabel: "January",
    makkahHotel: "Swissotel Makkah",
    makkahDistance: "150m from Haram",
    madinahHotel: "Shaza Al Madinah",
    madinahDistance: "200m from Masjid Nabawi",
    flight: "Saudia · Islamabad → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Private transport", "Meals"],
  },
  {
    id: "feb-eco",
    title: "8 Days Economy Umrah Package from Multan",
    image: "/images/packages/madinah-1.jpg",
    pricePerPerson: 185000,
    duration: "8 Days / 7 Nights",
    hotelCategory: "3 Star",
    roomSharing: "Quad Sharing",
    departureCity: "Multan",
    packageType: "Economy",
    travelMonth: "02",
    travelMonthLabel: "February",
    makkahHotel: "Elaf Kinda Hotel",
    makkahDistance: "800m from Haram",
    madinahHotel: "Saja Al Madinah",
    madinahDistance: "550m from Masjid Nabawi",
    flight: "Airblue · Multan → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Group transport"],
  },
  {
    id: "feb-std",
    title: "10 Days Standard Umrah Package from Peshawar",
    image: "/images/packages/madinah-2.jpg",
    pricePerPerson: 268000,
    duration: "10 Days / 9 Nights",
    hotelCategory: "4 Star",
    roomSharing: "Triple Sharing",
    departureCity: "Peshawar",
    packageType: "Standard",
    travelMonth: "02",
    travelMonthLabel: "February",
    makkahHotel: "Makkah Hotel",
    makkahDistance: "450m from Haram",
    madinahHotel: "Millennium Al Aqeeq",
    madinahDistance: "180m from Masjid Nabawi",
    flight: "Fly Jinnah · Peshawar → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Breakfast"],
  },
  {
    id: "mar-prem",
    title: "12 Days Premium Umrah Package from Lahore",
    image: "/images/packages/hotel-2.jpg",
    pricePerPerson: 355000,
    duration: "12 Days / 11 Nights",
    hotelCategory: "5 Star",
    roomSharing: "Double Sharing",
    departureCity: "Lahore",
    packageType: "Premium",
    travelMonth: "03",
    travelMonthLabel: "March",
    makkahHotel: "Conrad Makkah",
    makkahDistance: "120m from Haram",
    madinahHotel: "Anwar Al Madinah Movenpick",
    madinahDistance: "220m from Masjid Nabawi",
    flight: "PIA · Lahore → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Private transport", "Meals"],
  },
  {
    id: "mar-std",
    title: "9 Days Standard Umrah Package from Karachi",
    image: "/images/packages/makkah-3.jpg",
    pricePerPerson: 198000,
    duration: "9 Days / 8 Nights",
    hotelCategory: "4 Star",
    roomSharing: "Triple Sharing",
    departureCity: "Karachi",
    packageType: "Standard",
    travelMonth: "03",
    travelMonthLabel: "March",
    makkahHotel: "Hilton Suites Makkah",
    makkahDistance: "300m from Haram",
    madinahHotel: "Dallah Taibah Hotel",
    madinahDistance: "350m from Masjid Nabawi",
    flight: "Serene Air · Karachi → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Ziarat"],
  },
  {
    id: "apr-eco",
    title: "7 Days Economy Umrah Package from Karachi",
    image: "/images/packages/makkah-night.jpg",
    pricePerPerson: 172000,
    duration: "7 Days / 6 Nights",
    hotelCategory: "3 Star",
    roomSharing: "Quad Sharing",
    departureCity: "Karachi",
    packageType: "Economy",
    travelMonth: "04",
    travelMonthLabel: "April",
    makkahHotel: "Ajyad Makkah Hotel",
    makkahDistance: "900m from Haram",
    madinahHotel: "Al Haram Hotel Madinah",
    madinahDistance: "600m from Masjid Nabawi",
    flight: "Airblue · Karachi → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Group transport"],
  },
  {
    id: "apr-std",
    title: "9 Days Standard Umrah Package from Islamabad",
    image: "/images/packages/pkg-1.jpg",
    pricePerPerson: 255000,
    duration: "9 Days / 8 Nights",
    hotelCategory: "4 Star",
    roomSharing: "Triple Sharing",
    departureCity: "Islamabad",
    packageType: "Standard",
    travelMonth: "04",
    travelMonthLabel: "April",
    makkahHotel: "Hilton Suites Makkah",
    makkahDistance: "300m from Haram",
    madinahHotel: "Dallah Taibah Hotel",
    madinahDistance: "350m from Masjid Nabawi",
    flight: "Saudia · Islamabad → Madinah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Ziarat"],
  },
  {
    id: "may-eco",
    title: "7 Days Economy Umrah Package from Lahore",
    image: "/images/packages/makkah-1.jpg",
    pricePerPerson: 168000,
    duration: "7 Days / 6 Nights",
    hotelCategory: "3 Star",
    roomSharing: "Quad Sharing",
    departureCity: "Lahore",
    packageType: "Economy",
    travelMonth: "05",
    travelMonthLabel: "May",
    makkahHotel: "Al Kiswah Inn",
    makkahDistance: "700m from Haram",
    madinahHotel: "Saja Al Madinah",
    madinahDistance: "500m from Masjid Nabawi",
    flight: "PIA · Lahore → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport"],
  },
  {
    id: "jun-std",
    title: "10 Days Standard Umrah Package from Karachi",
    image: "/images/packages/makkah-3.jpg",
    pricePerPerson: 210000,
    duration: "10 Days / 9 Nights",
    hotelCategory: "4 Star",
    roomSharing: "Triple Sharing",
    departureCity: "Karachi",
    packageType: "Standard",
    travelMonth: "06",
    travelMonthLabel: "June",
    makkahHotel: "Pullman ZamZam",
    makkahDistance: "280m from Haram",
    madinahHotel: "Oberoi Madinah",
    madinahDistance: "320m from Masjid Nabawi",
    flight: "Airblue · Karachi → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Breakfast"],
  },
  {
    id: "jul-lux",
    title: "14 Days Luxury Umrah Package from Karachi",
    image: "/images/packages/makkah-4.jpg",
    pricePerPerson: 485000,
    duration: "14 Days / 13 Nights",
    hotelCategory: "5 Star",
    roomSharing: "Double Sharing",
    departureCity: "Karachi",
    packageType: "Luxury",
    travelMonth: "07",
    travelMonthLabel: "July",
    makkahHotel: "Raffles Makkah Palace",
    makkahDistance: "Haram facing",
    madinahHotel: "Hilton Madinah",
    madinahDistance: "Walking distance",
    flight: "Emirates via DXB · Karachi → Jeddah",
    includes: ["Visa", "Flights", "5★ hotels", "Private car", "All meals"],
  },
  {
    id: "jul-std",
    title: "10 Days Standard Umrah Package from Islamabad",
    image: "/images/packages/hotel-1.jpg",
    pricePerPerson: 225000,
    duration: "10 Days / 9 Nights",
    hotelCategory: "4 Star",
    roomSharing: "Triple Sharing",
    departureCity: "Islamabad",
    packageType: "Standard",
    travelMonth: "07",
    travelMonthLabel: "July",
    makkahHotel: "Makkah Hotel",
    makkahDistance: "400m from Haram",
    madinahHotel: "Millennium Al Aqeeq",
    madinahDistance: "250m from Masjid Nabawi",
    flight: "Saudia · Islamabad → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Ziarat"],
  },
  {
    id: "aug-eco",
    title: "8 Days Economy Umrah Package from Multan",
    image: "/images/packages/madinah-1.jpg",
    pricePerPerson: 205000,
    duration: "8 Days / 7 Nights",
    hotelCategory: "3 Star",
    roomSharing: "Quad Sharing",
    departureCity: "Multan",
    packageType: "Economy",
    travelMonth: "08",
    travelMonthLabel: "August",
    makkahHotel: "Elaf Kinda Hotel",
    makkahDistance: "850m from Haram",
    madinahHotel: "Al Haram Hotel Madinah",
    madinahDistance: "580m from Masjid Nabawi",
    flight: "Airblue · Multan → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Group transport"],
  },
  {
    id: "sep-std",
    title: "9 Days Standard Umrah Package from Lahore",
    image: "/images/packages/pkg-1.jpg",
    pricePerPerson: 188000,
    duration: "9 Days / 8 Nights",
    hotelCategory: "4 Star",
    roomSharing: "Triple Sharing",
    departureCity: "Lahore",
    packageType: "Standard",
    travelMonth: "09",
    travelMonthLabel: "September",
    makkahHotel: "Hilton Suites Makkah",
    makkahDistance: "320m from Haram",
    madinahHotel: "Dallah Taibah Hotel",
    madinahDistance: "340m from Masjid Nabawi",
    flight: "Serene Air · Lahore → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Ziarat"],
  },
  {
    id: "oct-eco",
    title: "7 Days Economy Umrah Package from Karachi",
    image: "/images/packages/makkah-1.jpg",
    pricePerPerson: 175000,
    duration: "7 Days / 6 Nights",
    hotelCategory: "3 Star",
    roomSharing: "Quad Sharing",
    departureCity: "Karachi",
    packageType: "Economy",
    travelMonth: "10",
    travelMonthLabel: "October",
    makkahHotel: "Al Kiswah Inn",
    makkahDistance: "620m from Haram",
    madinahHotel: "Anwar Al Madinah",
    madinahDistance: "420m from Masjid Nabawi",
    flight: "PIA direct · Karachi → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Ziarat"],
  },
  {
    id: "nov-std",
    title: "10 Days Standard Umrah Package from Lahore",
    image: "/images/packages/makkah-3.jpg",
    pricePerPerson: 245000,
    duration: "10 Days / 9 Nights",
    hotelCategory: "4 Star",
    roomSharing: "Triple Sharing",
    departureCity: "Lahore",
    packageType: "Standard",
    travelMonth: "11",
    travelMonthLabel: "November",
    makkahHotel: "Pullman ZamZam",
    makkahDistance: "250m from Haram",
    madinahHotel: "Oberoi Madinah",
    madinahDistance: "300m from Masjid Nabawi",
    flight: "Serene Air · Lahore → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Breakfast"],
  },
  {
    id: "nov-eco",
    title: "8 Days Economy Umrah Package from Peshawar",
    image: "/images/packages/madinah-2.jpg",
    pricePerPerson: 182000,
    duration: "8 Days / 7 Nights",
    hotelCategory: "3 Star",
    roomSharing: "Quad Sharing",
    departureCity: "Peshawar",
    packageType: "Economy",
    travelMonth: "11",
    travelMonthLabel: "November",
    makkahHotel: "Ajyad Makkah Hotel",
    makkahDistance: "880m from Haram",
    madinahHotel: "Saja Al Madinah",
    madinahDistance: "520m from Masjid Nabawi",
    flight: "Fly Jinnah · Peshawar → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Group transport"],
  },
  {
    id: "dec-std",
    title: "10 Days Standard Umrah Package from Lahore",
    image: "/images/packages/makkah-3.jpg",
    pricePerPerson: 245000,
    duration: "10 Days / 9 Nights",
    hotelCategory: "4 Star",
    roomSharing: "Triple Sharing",
    departureCity: "Lahore",
    packageType: "Standard",
    travelMonth: "12",
    travelMonthLabel: "December",
    makkahHotel: "Pullman ZamZam",
    makkahDistance: "250m from Haram",
    madinahHotel: "Oberoi Madinah",
    madinahDistance: "300m from Masjid Nabawi",
    flight: "Serene Air · Lahore → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Breakfast"],
  },
  {
    id: "dec-eco",
    title: "7 Days Economy Umrah Package from Karachi",
    image: "/images/packages/makkah-night.jpg",
    pricePerPerson: 195000,
    duration: "7 Days / 6 Nights",
    hotelCategory: "3 Star",
    roomSharing: "Quad Sharing",
    departureCity: "Karachi",
    packageType: "Economy",
    travelMonth: "12",
    travelMonthLabel: "December",
    makkahHotel: "Al Kiswah Inn",
    makkahDistance: "650m from Haram",
    madinahHotel: "Anwar Al Madinah",
    madinahDistance: "400m from Masjid Nabawi",
    flight: "PIA direct · Karachi → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Ziarat"],
  },
  {
    id: "dec-isb-std",
    title: "10 Days Standard Umrah Package from Islamabad",
    image: "/images/packages/hotel-2.jpg",
    pricePerPerson: 255000,
    duration: "10 Days / 9 Nights",
    hotelCategory: "4 Star",
    roomSharing: "Triple Sharing",
    departureCity: "Islamabad",
    packageType: "Standard",
    travelMonth: "12",
    travelMonthLabel: "December",
    makkahHotel: "Makarem Ajyad Makkah",
    makkahDistance: "350m from Haram",
    madinahHotel: "Shaza Al Madinah",
    madinahDistance: "280m from Masjid Nabawi",
    flight: "Saudia · Islamabad → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Ziarat"],
    isPopular: true,
  },
  {
    id: "dec-isb-eco",
    title: "7 Days Economy Umrah Package from Islamabad",
    image: "/images/packages/makkah-1.jpg",
    pricePerPerson: 210000,
    duration: "7 Days / 6 Nights",
    hotelCategory: "3 Star",
    roomSharing: "Quad Sharing",
    departureCity: "Islamabad",
    packageType: "Economy",
    travelMonth: "12",
    travelMonthLabel: "December",
    makkahHotel: "Elaf Kinda Hotel",
    makkahDistance: "550m from Haram",
    madinahHotel: "Anwar Al Madinah",
    madinahDistance: "450m from Masjid Nabawi",
    flight: "Airblue · Islamabad → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Group transport"],
  },
  {
    id: "dec-isb-prem",
    title: "12 Days Premium Umrah Package from Islamabad",
    image: "/images/packages/hotel-1.jpg",
    pricePerPerson: 345000,
    duration: "12 Days / 11 Nights",
    hotelCategory: "5 Star",
    roomSharing: "Double Sharing",
    departureCity: "Islamabad",
    packageType: "Premium",
    travelMonth: "12",
    travelMonthLabel: "December",
    makkahHotel: "Conrad Makkah",
    makkahDistance: "120m from Haram",
    madinahHotel: "Oberoi Madinah",
    madinahDistance: "200m from Masjid Nabawi",
    flight: "Saudia · Islamabad → Madinah",
    includes: ["Visa", "Return flights", "Hotels", "Private transfer", "Breakfast"],
    isPopular: true,
  },
  {
    id: "dec-khi-std",
    title: "10 Days Standard Umrah Package from Karachi",
    image: "/images/packages/makkah-2.jpg",
    pricePerPerson: 238000,
    duration: "10 Days / 9 Nights",
    hotelCategory: "4 Star",
    roomSharing: "Triple Sharing",
    departureCity: "Karachi",
    packageType: "Standard",
    travelMonth: "12",
    travelMonthLabel: "December",
    makkahHotel: "Swissotel Makkah",
    makkahDistance: "300m from Haram",
    madinahHotel: "Saja Al Madinah",
    madinahDistance: "400m from Masjid Nabawi",
    flight: "PIA · Karachi → Jeddah",
    includes: ["Visa", "Return flights", "Hotels", "Transport", "Ziarat"],
  },
];

function matchesPackageType(pkg, type) {
  const value = String(type || "").trim();
  if (!value) return true;
  const normalized = value.toLowerCase();
  const pkgType = String(pkg.packageType || "").toLowerCase();
  const hotel = String(pkg.hotelCategory || "").toLowerCase();
  const title = String(pkg.title || "").toLowerCase();

  if (normalized === "5-star" || normalized === "5 star") {
    return hotel.includes("5") || title.includes("5 star") || pkgType.includes("5");
  }
  if (normalized === "ramadan") {
    return pkgType.includes("ramadan") || title.includes("ramadan");
  }
  if (normalized === "december") {
    return pkg.travelMonth === "12" || pkgType.includes("december");
  }
  return pkgType === normalized;
}

function matchesCity(pkg, city) {
  if (!city) return true;
  return (
    String(pkg.departureCity || "").toLowerCase() ===
    String(city).toLowerCase()
  );
}

function matchesMonth(pkg, month) {
  if (!month) return true;
  const key = String(month).slice(-2);
  return String(pkg.travelMonth || "") === key;
}

/**
 * Filter packages for the home search form.
 * Tries exact city+month+type first, then relaxes filters so results stay useful.
 */
export function searchPackages({
  city = "",
  month = "",
  packageType = "",
} = {}) {
  const all = UMRAH_PACKAGES;
  const filters = {
    city: Boolean(city),
    month: Boolean(month),
    packageType: Boolean(packageType),
  };

  const apply = (useCity, useMonth, useType) =>
    all.filter(
      (pkg) =>
        (!useCity || matchesCity(pkg, city)) &&
        (!useMonth || matchesMonth(pkg, month)) &&
        (!useType || matchesPackageType(pkg, packageType)),
    );

  const strategies = [
    {
      mode: "exact",
      label: "Exact matches for your search",
      packages: apply(filters.city, filters.month, filters.packageType),
    },
    {
      mode: "city-type",
      label: "Closest matches by city and package type",
      packages: apply(filters.city, false, filters.packageType),
    },
    {
      mode: "city-month",
      label: "Closest matches by city and travel month",
      packages: apply(filters.city, filters.month, false),
    },
    {
      mode: "city",
      label: "Packages from your selected city",
      packages: apply(filters.city, false, false),
    },
    {
      mode: "type",
      label: "Packages matching your package type",
      packages: apply(false, false, filters.packageType),
    },
    {
      mode: "all",
      label: "All Umrah packages from Pakistan",
      packages: all,
    },
  ];

  const hit = strategies.find((item) => item.packages.length > 0) || strategies.at(-1);
  const sorted = [...hit.packages].sort(
    (a, b) => a.pricePerPerson - b.pricePerPerson,
  );

  return {
    packages: sorted,
    mode: hit.mode,
    label: hit.label,
    exact: hit.mode === "exact" && sorted.length > 0,
    filters: {
      city: city || "",
      month: month || "",
      packageType: packageType || "",
    },
    total: sorted.length,
    fromPrice: sorted[0]?.pricePerPerson || null,
  };
}

export function formatPKR(amount) {
  return `Rs ${amount.toLocaleString("en-PK")}`;
}

export function getPackageSlug(pkg) {
  const base = String(pkg.title || pkg.id)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${base}-${pkg.id}`;
}

export function getPackageBySlug(slug) {
  if (!slug) return null;
  return (
    UMRAH_PACKAGES.find((pkg) => getPackageSlug(pkg) === slug) ||
    UMRAH_PACKAGES.find((pkg) => pkg.id === slug) ||
    null
  );
}

export function getPackageDays(pkg) {
  const match = String(pkg?.duration || "").match(/(\d+)\s*Days?/i);
  return match ? Number(match[1]) : 7;
}

export function getPackageDetail(pkg) {
  if (!pkg) return null;

  const days = getPackageDays(pkg);
  const rating = (
    4.5 +
    ((String(pkg.id).charCodeAt(0) || 1) % 5) * 0.1
  ).toFixed(1);
  const reviews = 800 + ((String(pkg.id).charCodeAt(1) || 2) % 12) * 120;

  return {
    ...pkg,
    slug: getPackageSlug(pkg),
    days,
    rating,
    reviews,
    badge: `${pkg.packageType} Package`,
    tagline: `A clear ${days}-day Umrah journey from ${pkg.departureCity} with hotels, flights and transport details upfront.`,
    overviewHeading: "Package Overview",
    overviewParagraphs: [
      `This ${pkg.title} is built for pilgrims travelling from ${pkg.departureCity}. It covers approximately ${pkg.duration}, with ${pkg.hotelCategory} hotels on ${pkg.roomSharing?.toLowerCase() || "sharing"} and starting from ${formatPKR(pkg.pricePerPerson)} per person. The itinerary balances worship time in Makkah and Madinah with comfortable rest, clear hotel distance details and practical transport support throughout the stay.`,
      `Makkah stay is planned at ${pkg.makkahHotel} (${pkg.makkahDistance}) and Madinah at ${pkg.madinahHotel} (${pkg.madinahDistance}). Flights are listed as ${pkg.flight}. Confirm exact dates, room basis and airfare on your written quotation before booking.`,
    ],
    detailParagraphs: [
      `Makkah stay is planned at ${pkg.makkahHotel} (${pkg.makkahDistance}) and Madinah at ${pkg.madinahHotel} (${pkg.madinahDistance}). Flights are listed as ${pkg.flight}. Group or private transfers are arranged according to the package plan so you can move between the airport, hotels and Haram with less hassle.`,
      `Before you finalize, review room sharing, hotel walking distance, visa handling and whether meals are included. A written quotation for your preferred travel month confirms the final price, airline and night split for this ${days}-day journey from ${pkg.departureCity}.`,
    ],
    highlights: [
      { label: "Round Trip Flights", key: "flights" },
      { label: `${pkg.hotelCategory} Hotels`, key: "hotels" },
      { label: "24/7 Support", key: "support" },
      { label: "Hassle-Free Travel", key: "travel" },
    ],
    inclusions: [
      "Round Trip Flights",
      `${pkg.hotelCategory} Hotels`,
      "Transport in Makkah & Madinah",
      "Visa Assistance",
      "Guided Ziyarat",
      "24/7 Customer Support",
      ...(pkg.includes || [])
        .filter(
          (item) =>
            !/flight|hotel|transport|visa|ziarat|support/i.test(item),
        )
        .slice(0, 2),
    ],
    hotelsHeading: `Hotels Included in ${days} Days Umrah Package`,
    hotels: [
      {
        name: pkg.makkahHotel,
        location: "Makkah",
        distance: pkg.makkahDistance,
        rating: "4.6",
        reviews: "1,100+",
        shuttle: "Haram shuttle included",
        image: pkg.image || "/images/packages/makkah-1.jpg",
      },
      {
        name: pkg.madinahHotel,
        location: "Madinah",
        distance: pkg.madinahDistance,
        rating: "4.7",
        reviews: "950+",
        shuttle: "Masjid Nabawi shuttle included",
        image: "/images/packages/madinah-1.jpg",
      },
    ],
    faqs: buildPackageFaqs(pkg, days),
    contentHtml: `
<p><strong>${pkg.title}</strong> is a ${days}-day Umrah plan from <strong>${pkg.departureCity}</strong> with ${pkg.hotelCategory} hotels on ${pkg.roomSharing || "sharing"} basis. Starting guidance is ${formatPKR(pkg.pricePerPerson)} per person. The itinerary is built so worship time in Makkah and Madinah stays practical, with hotel distance and flight notes shown upfront.</p>
<p>Makkah nights are planned at ${pkg.makkahHotel} (${pkg.makkahDistance}) and Madinah nights at ${pkg.madinahHotel} (${pkg.madinahDistance}). Flights are listed as ${pkg.flight}. Compare this option against nearby durations and hotel levels before you enquire — a slightly nearer hotel can matter more than a small price difference for elders.</p>
<h2>What this ${days}-day package usually covers</h2>
<ul>
  <li>${pkg.hotelCategory} hotels in Makkah and Madinah</li>
  <li>Room basis: ${pkg.roomSharing || "as quoted"}</li>
  <li>Saudi ground transport as per package plan</li>
  <li>Visa assistance and Ziyarat support where listed</li>
  <li>Flight arrangement note: ${pkg.flight}</li>
</ul>
<h2>Booking tips for travellers from ${pkg.departureCity}</h2>
<p>Share travel month, adults/children count and any hotel preference when you enquire. Peak months such as Ramadan and December need earlier booking so nearer rooms stay available. Always match the hotel names on marketing material with the voucher before deposit.</p>
<blockquote><p>Confirm every inclusion in writing for this ${pkg.packageType} package — price, hotels, nights and airfare should be date-specific.</p></blockquote>
`,
  };
}

export function getMonthMeta(month) {
  if (!month || month === "all") return null;
  return CALENDAR_MONTHS.find((item) => item.value === month) ?? null;
}

export function getPackagesByMonth(month) {
  if (!month || month === "all") return UMRAH_PACKAGES;
  return UMRAH_PACKAGES.filter((pkg) => pkg.travelMonth === month);
}

export function getMonthFromPrice(monthValue) {
  const packages = getPackagesByMonth(monthValue);
  if (!packages.length) {
    return getMonthMeta(monthValue)?.fromPrice ?? 0;
  }
  return Math.min(...packages.map((pkg) => pkg.pricePerPerson));
}

export function findPackagesForBudget(budget, city) {
  let list = [...UMRAH_PACKAGES].sort((a, b) => a.pricePerPerson - b.pricePerPerson);

  if (city) {
    const cityMatch = list.filter(
      (pkg) => pkg.departureCity.toLowerCase() === city.toLowerCase(),
    );
    if (cityMatch.length) list = cityMatch;
  }

  if (budget) {
    const under = list.filter((pkg) => pkg.pricePerPerson <= budget);
    if (under.length >= 2) return under.slice(0, 3);
    return list.slice(0, 3);
  }

  return list.slice(0, 3);
}
