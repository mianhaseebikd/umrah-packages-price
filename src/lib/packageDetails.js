import { SITE } from "@/lib/constants";
import { UMRAH_PACKAGES } from "@/lib/packages";

function parseNights(duration) {
  const match = String(duration || "").match(/(\d+)\s*Nights?/i);
  return match ? Number(match[1]) : null;
}

function parseDays(duration) {
  const match = String(duration || "").match(/(\d+)\s*Days?/i);
  return match ? Number(match[1]) : null;
}

function parseAirline(flight) {
  if (!flight) return "Not listed";
  return flight.split("·")[0]?.trim() || flight;
}

function parseRoute(flight) {
  if (!flight) return "Not listed";
  const parts = flight.split("·");
  return parts[1]?.trim() || flight;
}

function distanceMeters(distance) {
  if (!distance) return null;
  if (/facing|walking/i.test(distance)) return 50;
  const match = distance.match(/(\d+)\s*m/i);
  return match ? Number(match[1]) : null;
}

function deriveTransport(includes = []) {
  const joined = includes.join(" ").toLowerCase();
  if (joined.includes("private")) return "Private transport";
  if (joined.includes("group")) return "Group transport";
  if (joined.includes("transport")) return "Shared transport";
  return "Not listed";
}

function deriveMeals(includes = []) {
  const joined = includes.join(" ").toLowerCase();
  if (joined.includes("all meals") || joined.includes("meals")) return "Meals included";
  if (joined.includes("breakfast")) return "Breakfast included";
  return "Not listed";
}

function deriveExclusions(includes = []) {
  const set = new Set(includes.map((item) => item.toLowerCase()));
  const exclusions = [];
  if (![...set].some((i) => i.includes("meal") || i.includes("breakfast"))) {
    exclusions.push("Meals (unless listed)");
  }
  if (![...set].some((i) => i.includes("ziarat") || i.includes("ziyarat"))) {
    exclusions.push("Guided Ziyarat");
  }
  if (![...set].some((i) => i.includes("private"))) {
    exclusions.push("Private car (unless listed)");
  }
  exclusions.push("Personal expenses");
  return exclusions;
}

function buildItinerary(pkg, nights) {
  const days = parseDays(pkg.duration) || (nights ? nights + 1 : 7);
  const makkahNights = Math.max(2, Math.ceil((nights || days - 1) * 0.55));
  const madinahNights = Math.max(1, (nights || days - 1) - makkahNights);
  const items = [
    {
      day: 1,
      title: "Departure & arrival",
      detail: `Fly from ${pkg.departureCity}. Airport transfer to Makkah hotel.`,
    },
  ];

  for (let d = 2; d <= makkahNights + 1 && d < days; d += 1) {
    items.push({
      day: d,
      title: "Makkah stay",
      detail: `Stay at ${pkg.makkahHotel} (${pkg.makkahDistance}). Umrah rites / Haram prayers.`,
    });
  }

  items.push({
    day: Math.min(makkahNights + 2, days - 1),
    title: "Transfer to Madinah",
    detail: `Travel to Madinah. Check-in at ${pkg.madinahHotel} (${pkg.madinahDistance}).`,
  });

  for (let d = makkahNights + 3; d < days; d += 1) {
    items.push({
      day: d,
      title: "Madinah stay",
      detail: `Stay near Masjid Nabawi. Optional Ziyarat if included in package.`,
    });
  }

  items.push({
    day: days,
    title: "Return journey",
    detail: `Checkout and return flight towards ${pkg.departureCity}.`,
  });

  return {
    makkahNights,
    madinahNights,
    days,
    items: items
      .filter((item, index, arr) => arr.findIndex((x) => x.day === item.day) === index)
      .sort((a, b) => a.day - b.day),
    label: "Estimated itinerary (demo — confirm with operator)",
  };
}

/** Enrich listed package with derived compare fields. Does not invent supplier rates. */
export function enrichPackage(pkg) {
  if (!pkg) return null;
  const nights = parseNights(pkg.duration);
  const itinerary = buildItinerary(pkg, nights);
  const includes = pkg.includes || [];

  return {
    ...pkg,
    priceType: "listed_estimate",
    priceLabel: "Listed estimate — confirm with operator before booking",
    totalNights: nights,
    makkahNights: itinerary.makkahNights,
    madinahNights: itinerary.madinahNights,
    airline: parseAirline(pkg.flight),
    flightRoute: parseRoute(pkg.flight),
    flightTiming: "Not listed",
    baggage: "Not listed",
    transport: deriveTransport(includes),
    meals: deriveMeals(includes),
    visaIncluded: includes.some((i) => /visa/i.test(i)),
    ziyaratIncluded: includes.some((i) => /ziarat|ziyarat/i.test(i)),
    exclusions: deriveExclusions(includes),
    additionalCharges: "Not listed",
    itinerary,
    makkahDistanceMeters: distanceMeters(pkg.makkahDistance),
    madinahDistanceMeters: distanceMeters(pkg.madinahDistance),
    operator: {
      agencyName: SITE.name,
      contactPerson: null,
      phone: SITE.phone || null,
      whatsapp: null,
      email: SITE.email || null,
      note: SITE.contactNote,
    },
  };
}

export function getPackageById(id) {
  const pkg = UMRAH_PACKAGES.find((item) => item.id === id);
  return enrichPackage(pkg);
}

export function enrichPackages(list = []) {
  return list.map((pkg) => enrichPackage(pkg)).filter(Boolean);
}

export function getBestValuePackage(packages = []) {
  if (!packages.length) return null;
  return [...packages].sort((a, b) => {
    const aScore =
      a.pricePerPerson + (a.makkahDistanceMeters ?? 900) * 40 - (a.visaIncluded ? 5000 : 0);
    const bScore =
      b.pricePerPerson + (b.makkahDistanceMeters ?? 900) * 40 - (b.visaIncluded ? 5000 : 0);
    return aScore - bScore;
  })[0];
}

export function getClosestHotelPackage(packages = []) {
  if (!packages.length) return null;
  return [...packages].sort(
    (a, b) => (a.makkahDistanceMeters ?? 9999) - (b.makkahDistanceMeters ?? 9999),
  )[0];
}

export function getCheapestPackage(packages = []) {
  if (!packages.length) return null;
  return [...packages].sort((a, b) => a.pricePerPerson - b.pricePerPerson)[0];
}
