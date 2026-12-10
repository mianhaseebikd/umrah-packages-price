import { DEPARTURE_CITIES } from "@/lib/constants";

const CITY_ALIASES = [
  { match: /karachi|sindh/i, city: "Karachi" },
  { match: /lahore|punjab/i, city: "Lahore" },
  { match: /islamabad|rawalpindi|rwp|isb/i, city: "Islamabad" },
  { match: /multan/i, city: "Multan" },
  { match: /peshawar|khyber/i, city: "Peshawar" },
  { match: /faisalabad|lyallpur/i, city: "Faisalabad" },
];

export const DEFAULT_COMPARE_CITY = "Karachi";

export function normalizeDepartureCity(value) {
  const text = String(value || "").trim();
  if (!text) return null;

  const exact = DEPARTURE_CITIES.find(
    (item) => item.value.toLowerCase() === text.toLowerCase(),
  );
  if (exact) return exact.value;

  const alias = CITY_ALIASES.find((item) => item.match.test(text));
  return alias?.city || null;
}

/** Best-effort city guess from IP geolocation APIs. Falls back to null. */
export async function detectCityFromIp() {
  if (typeof window === "undefined") return null;

  const controllers = [
    "https://ipapi.co/json/",
    "https://ipwho.is/",
  ];

  for (const url of controllers) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(2500),
      });
      if (!response.ok) continue;
      const data = await response.json();
      const city = normalizeDepartureCity(
        data.city || data.region || data.regionName || "",
      );
      if (city) return city;
    } catch {
      // try next provider
    }
  }

  return null;
}
