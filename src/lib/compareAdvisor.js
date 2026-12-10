import {
  enrichPackage,
  getBestValuePackage,
  getCheapestPackage,
  getClosestHotelPackage,
} from "@/lib/packageDetails";
import { formatPKR, UMRAH_PACKAGES } from "@/lib/packages";

export const COMPARE_ADVISOR_PROFILE = {
  name: "Sara",
  role: "AI Package Advisor",
  status: "Online",
  mode: "demo",
  notice:
    "Demo AI advisor — recommendations use your selected listed packages only. Prices are listed estimates, not supplier-confirmed bookings.",
};

export const SUGGESTED_QUESTIONS = [
  "Which package is best for my budget?",
  "Which hotel is closer to Haram?",
  "Can I get a cheaper package?",
  "Which package is better for my family?",
  "Explain the flight and transport differences",
];

function extractBudget(text) {
  const cleaned = text.replace(/,/g, "");
  const lac = cleaned.match(/(\d+(?:\.\d+)?)\s*(lac|lakh)/i);
  if (lac) return Math.round(Number(lac[1]) * 100000);
  const num = cleaned.match(/(\d{5,7})/);
  return num ? Number(num[1]) : null;
}

function extractFamilySize(text) {
  const match = text.match(/(\d+)\s*(family|people|persons|adults|members)/i);
  if (match) return Number(match[1]);
  if (/family|kids|children/i.test(text)) return 4;
  return null;
}

function wantsComfort(text) {
  return /comfort|premium|luxury|double|private|5\s*star|closer|near haram/i.test(
    text,
  );
}

function wantsBudget(text) {
  return /cheap|budget|saver|economy|kam|sasta|affordable/i.test(text);
}

function wantsFamily(text) {
  return /family|kids|children|bachay|quad|triple/i.test(text);
}

export function analyzePackages(packages = []) {
  const list = packages.map((pkg) => enrichPackage(pkg)).filter(Boolean);
  const cheapest = getCheapestPackage(list);
  const closest = getClosestHotelPackage(list);
  const bestValue = getBestValuePackage(list);

  return {
    packages: list,
    cheapest,
    closest,
    bestValue,
    priceSpread:
      list.length > 1
        ? Math.max(...list.map((p) => p.pricePerPerson)) -
          Math.min(...list.map((p) => p.pricePerPerson))
        : 0,
  };
}

function packageSummary(pkg) {
  return `${pkg.title}: ${formatPKR(pkg.pricePerPerson)}/pp · ${pkg.duration} · Makkah ${pkg.makkahHotel} (${pkg.makkahDistance}) · Flight ${pkg.flight} · ${pkg.roomSharing}`;
}

function buildRecommendationCards(packages, prefs = {}) {
  const analysis = analyzePackages(packages);
  const cards = [];

  if (analysis.bestValue) {
    cards.push({
      label: "Best Value for Money",
      package: analysis.bestValue,
      why: `${analysis.bestValue.title} balances listed price (${formatPKR(analysis.bestValue.pricePerPerson)}) with Haram distance (${analysis.bestValue.makkahDistance}) and inclusions.`,
      compromises: analysis.bestValue.exclusions.slice(0, 2),
    });
  }

  if (analysis.cheapest && analysis.cheapest.id !== analysis.bestValue?.id) {
    cards.push({
      label: "Best Match for Your Budget",
      package: analysis.cheapest,
      why: `Lowest listed estimate among your selected packages at ${formatPKR(analysis.cheapest.pricePerPerson)} per person.`,
      compromises: [
        analysis.cheapest.makkahDistance,
        analysis.cheapest.roomSharing,
      ],
    });
  }

  if (analysis.closest) {
    cards.push({
      label: "Best Hotel Location",
      package: analysis.closest,
      why: `Closest listed Makkah hotel distance: ${analysis.closest.makkahDistance}.`,
      compromises:
        analysis.closest.pricePerPerson > (analysis.cheapest?.pricePerPerson || 0)
          ? ["Higher listed price than the cheapest selected option"]
          : [],
    });
  }

  const familyPkg =
    analysis.packages.find((pkg) => /quad|triple/i.test(pkg.roomSharing)) ||
    analysis.cheapest;
  if (familyPkg) {
    cards.push({
      label: "Best Family Option",
      package: familyPkg,
      why: `${familyPkg.roomSharing} helps share cost for family travel. Duration ${familyPkg.duration}.`,
      compromises: familyPkg.exclusions.slice(0, 2),
    });
  }

  const comfortPkg =
    analysis.packages.find((pkg) => /double|5 star|private/i.test(`${pkg.roomSharing} ${pkg.hotelCategory} ${pkg.transport}`)) ||
    analysis.packages.sort((a, b) => b.pricePerPerson - a.pricePerPerson)[0];
  if (comfortPkg) {
    cards.push({
      label: "Most Comfortable Option",
      package: comfortPkg,
      why: `${comfortPkg.hotelCategory}, ${comfortPkg.roomSharing}, transport: ${comfortPkg.transport}.`,
      compromises: ["Usually higher listed price"],
    });
  }

  // Deduplicate by package+label uniqueness, max 4
  const seen = new Set();
  const unique = [];
  for (const card of cards) {
    const key = `${card.label}-${card.package.id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(card);
    if (unique.length >= 4) break;
  }

  if (prefs.budget) {
    const under = analysis.packages.filter((p) => p.pricePerPerson <= prefs.budget);
    if (!under.length) {
      const alternatives = UMRAH_PACKAGES.filter(
        (p) => p.pricePerPerson <= prefs.budget,
      )
        .sort((a, b) => a.pricePerPerson - b.pricePerPerson)
        .slice(0, 2)
        .map((p) => enrichPackage(p));

      return {
        cards: unique,
        alternatives,
        budgetNote: `None of your selected packages fit ${formatPKR(prefs.budget)}/pp. Below are cheaper listed alternatives from the catalog (still estimates).`,
      };
    }
  }

  return { cards: unique, alternatives: [], budgetNote: null };
}

export function buildCompareAdvisorReply(userText, packages = [], context = {}) {
  const analysis = analyzePackages(packages);
  const text = userText.trim();
  const lower = text.toLowerCase();
  const budget = extractBudget(text) || context.budget || null;
  const familySize = extractFamilySize(text) || context.familySize || null;
  const nextContext = {
    ...context,
    budget: budget || context.budget,
    familySize: familySize || context.familySize,
    comfort: wantsComfort(text) || context.comfort,
    budgetFocus: wantsBudget(text) || context.budgetFocus,
    familyFocus: wantsFamily(text) || context.familyFocus,
  };

  if (!analysis.packages.length) {
    return {
      context: nextContext,
      messages: [
        {
          text: "Pehle homepage se kam az kam 2 packages Add to Compare karein, phir yahan wapas aayein.",
        },
      ],
      recommendations: { cards: [], alternatives: [], budgetNote: null },
    };
  }

  if (/salam|assalam|hello|hi|start/i.test(lower) && text.length < 40) {
    return {
      context: nextContext,
      messages: [
        {
          text: "Wa Alaikum Assalam. Main Sara hun — demo AI package advisor. Main aapke selected packages ko listed prices ke sath compare karti hun.",
        },
        {
          text: "Budget, family size aur comfort preference bataein. Ya suggested questions try karein.",
        },
      ],
      recommendations: buildRecommendationCards(analysis.packages, nextContext),
    };
  }

  if (/closer|haram|distance|hotel location/i.test(lower)) {
    const pkg = analysis.closest;
    return {
      context: nextContext,
      messages: [
        {
          text: `Closest Haram listing among your selection: ${pkg.title} — ${pkg.makkahHotel}, ${pkg.makkahDistance}. Madinah: ${pkg.madinahHotel} (${pkg.madinahDistance}).`,
        },
        {
          text: `Price difference vs cheapest selected: ${formatPKR(pkg.pricePerPerson - analysis.cheapest.pricePerPerson)} more per person (listed estimates).`,
        },
      ],
      recommendations: buildRecommendationCards(analysis.packages, nextContext),
    };
  }

  if (/flight|transport|airline/i.test(lower)) {
    const lines = analysis.packages.map(
      (pkg) =>
        `• ${pkg.title}: ${pkg.flight} · baggage ${pkg.baggage} · transport ${pkg.transport}`,
    );
    return {
      context: nextContext,
      messages: [
        {
          text: "Flight & transport differences in your selection:\n" + lines.join("\n"),
        },
        {
          text: "Flight timings and baggage are marked “Not listed” where supplier data is missing — confirm before booking.",
        },
      ],
      recommendations: buildRecommendationCards(analysis.packages, nextContext),
    };
  }

  if (/family|kids|children/i.test(lower)) {
    const familyPkg =
      analysis.packages.find((pkg) => /quad|triple/i.test(pkg.roomSharing)) ||
      analysis.cheapest;
    return {
      context: nextContext,
      messages: [
        {
          text: `Family ke liye ${familyPkg.title} better lagta hai kyunki ${familyPkg.roomSharing} cost share karta hai. Duration ${familyPkg.duration}, listed ${formatPKR(familyPkg.pricePerPerson)}/pp.`,
        },
        {
          text: familySize
            ? `Aapne ~${familySize} travelers mention kiye. Rough listed total ≈ ${formatPKR(familyPkg.pricePerPerson * familySize)} (estimate only).`
            : "Family size bata dein taake rough total estimate clear ho.",
        },
      ],
      recommendations: buildRecommendationCards(analysis.packages, nextContext),
    };
  }

  if (/cheap|cheaper|budget|sasta|kam/i.test(lower) || budget) {
    const prefs = { ...nextContext, budget: budget || nextContext.budget };
    const recs = buildRecommendationCards(analysis.packages, prefs);
    const pkg = analysis.cheapest;
    return {
      context: prefs,
      messages: [
        {
          text: budget
            ? `Aapka budget ${formatPKR(budget)}/pp note kar liya.`
            : `Cheapest selected listed package: ${pkg.title} at ${formatPKR(pkg.pricePerPerson)}/pp.`,
        },
        {
          text: recs.budgetNote
            ? recs.budgetNote
            : `Trade-off: ${pkg.makkahDistance}, ${pkg.roomSharing}, transport ${pkg.transport}.`,
        },
        {
          text: "Main ne recommendation cards update kar diye hain — Best Match / Best Value labels check karein.",
        },
      ],
      recommendations: recs,
    };
  }

  if (/best|recommend|suggest|value|kaun/i.test(lower)) {
    const pkg = analysis.bestValue;
    return {
      context: nextContext,
      messages: [
        {
          text: `Overall listed best value in your selection: ${pkg.title}.`,
        },
        { text: packageSummary(pkg) },
        {
          text: `Pros: relatively balanced price + location. Cons: ${pkg.exclusions.slice(0, 2).join("; ")}.`,
        },
      ],
      recommendations: buildRecommendationCards(analysis.packages, nextContext),
    };
  }

  if (/explain|difference|compare|detail/i.test(lower)) {
    return {
      context: nextContext,
      messages: [
        {
          text:
            "Selected packages overview:\n" +
            analysis.packages.map((pkg) => `• ${packageSummary(pkg)}`).join("\n"),
        },
        {
          text: `Price spread: ${formatPKR(analysis.priceSpread)}. Closest hotel: ${analysis.closest.title}. Best value pick: ${analysis.bestValue.title}.`,
        },
      ],
      recommendations: buildRecommendationCards(analysis.packages, nextContext),
    };
  }

  // Default guided response
  const recs = buildRecommendationCards(analysis.packages, nextContext);
  return {
    context: nextContext,
    messages: [
      {
        text: `Aapke ${analysis.packages.length} selected packages compare kiye. Best value: ${analysis.bestValue.title}; closest Haram: ${analysis.closest.title}; cheapest: ${analysis.cheapest.title}.`,
      },
      {
        text: "Budget, family size ya comfort preference aur detail mein bataein — main recommendation cards adjust kar dungi. Ye demo AI hai; rates listed estimates hain.",
      },
    ],
    recommendations: recs,
  };
}
