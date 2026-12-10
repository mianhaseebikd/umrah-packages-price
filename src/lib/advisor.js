import { findPackagesForBudget, formatPKR } from "@/lib/packages";

const CITIES = ["Karachi", "Lahore", "Islamabad", "Multan", "Peshawar", "Faisalabad"];

export function extractBudget(text) {
  const cleaned = text.replace(/,/g, "");
  const lacMatch = cleaned.match(/(\d+(?:\.\d+)?)\s*(lac|lakh|لاکھ)/i);
  if (lacMatch) return Math.round(Number(lacMatch[1]) * 100000);

  const numberMatch = cleaned.match(/(\d{5,7})/);
  if (numberMatch) return Number(numberMatch[1]);

  return null;
}

export function extractCity(text) {
  return CITIES.find((city) => text.toLowerCase().includes(city.toLowerCase())) || null;
}

export function extractDays(text) {
  const match = text.match(/(\d+)\s*(day|days|raat|night|nights)/i);
  return match ? Number(match[1]) : null;
}

export function buildAdvisorReply(userText, context = {}) {
  const lower = userText.toLowerCase();
  const budget = extractBudget(userText) || context.budget || null;
  const city = extractCity(userText) || context.city || null;
  const days = extractDays(userText) || context.days || null;

  const nextContext = {
    ...context,
    budget: budget || context.budget,
    city: city || context.city,
    days: days || context.days,
  };

  if (
    /salam|assalam|hello|hi|hey|start|help/i.test(lower) &&
    !budget &&
    !city
  ) {
    return {
      context: nextContext,
      messages: [
        {
          text: "Wa Alaikum Assalam. Main Sara hun, UmrahPackagePrice.pk se.",
        },
        {
          text: "Budget, departure city aur kitne din ka package chahiye bata dein — main hotels, flights aur packages cards mein compare karke dikhati hun.",
        },
      ],
    };
  }

  if (!nextContext.budget) {
    return {
      context: nextContext,
      messages: [
        {
          text: "Pehle budget bata dein (maslan 2 lac ya 250000). Us range ke under main packages, hotels aur flights cards mein ready karti hun.",
        },
      ],
    };
  }

  if (!nextContext.city) {
    return {
      context: nextContext,
      messages: [
        {
          text: `Budget mil gaya: ${formatPKR(nextContext.budget)} per person. Ab departure city bata dein — Karachi, Lahore, Islamabad, Multan, Peshawar ya Faisalabad?`,
        },
      ],
    };
  }

  const packages = findPackagesForBudget(nextContext.budget, nextContext.city);
  const recommended = packages[0];

  return {
    context: { ...nextContext, packagesReady: true },
    messages: [
      {
        text: `Aapke liye ${nextContext.city} se, ${formatPKR(nextContext.budget)} ke under ye Umrah packages ready hain${days ? ` (approx ${days} days note kar li)` : ""}. Har card mein hotel, flight aur distance details hain:`,
        packages,
      },
      {
        text: `Mera suggestion: ${recommended.title} — Haram distance ${recommended.makkahDistance}, flight ${recommended.flight}, price ${formatPKR(recommended.pricePerPerson)}/pp.`,
      },
      {
        text: "Agar hotel aur qareeb chahiye, ya double sharing prefer karte hain, bata dein — main options adjust kar deti hun.",
      },
    ],
  };
}

export const ADVISOR_PROFILE = {
  name: "Sara",
  role: "Package Advisor",
  status: "Online",
  avatar: "/images/advisor.jpg",
};
