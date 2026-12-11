import { CALENDAR_MONTHS } from "@/lib/packages";
import { CITY_PACKAGES, DURATION_PACKAGES } from "@/lib/homeSections";

function doc(type, slug, label, value, sortOrder, image = "", meta = {}) {
  return {
    type,
    slug,
    label,
    value,
    image,
    sortOrder,
    meta,
    isActive: true,
  };
}

/** Star Wise = UI package category cards (exact list from site). */
export const STAR_WISE_SEED = [
  {
    slug: "economy",
    label: "Economy Package",
    value: "Economy",
    image: "/images/packages/makkah-1.jpg",
  },
  {
    slug: "family",
    label: "Family Package",
    value: "Family",
    image: "/images/packages/pkg-4.jpg",
  },
  {
    slug: "couple",
    label: "Couple Package",
    value: "Couple",
    image: "/images/packages/madinah-2.jpg",
  },
  {
    slug: "group",
    label: "Group Package",
    value: "Group",
    image: "/images/packages/pkg-7.jpg",
  },
  {
    slug: "customized",
    label: "Customized Package",
    value: "Customized",
    image: "/images/packages/pkg-8.jpg",
  },
  {
    slug: "3-star",
    label: "3 Star Packages",
    value: "3 Star",
    image: "/images/packages/madinah-1.jpg",
  },
  {
    slug: "4-star",
    label: "4 Star Packages",
    value: "4 Star",
    image: "/images/packages/hotel-2.jpg",
  },
  {
    slug: "5-star",
    label: "5 Star Packages",
    value: "5 Star",
    image: "/images/packages/hotel-1.jpg",
  },
  {
    slug: "luxury",
    label: "Luxury Packages",
    value: "Luxury",
    image: "/images/packages/makkah-2.jpg",
  },
];

export function buildDefinitionSeedDocs() {
  const docs = [];
  let order = 1;

  for (const s of STAR_WISE_SEED) {
    docs.push(
      doc("star", s.slug, s.label, s.value, order++, s.image, {
        title: s.label,
      }),
    );
  }

  // Durations from UI cards
  for (const d of DURATION_PACKAGES) {
    docs.push(
      doc(
        "duration",
        d.id,
        `${d.days} Days`,
        `${d.days} Days / ${Math.max(d.days - 1, 0)} Nights`,
        order++,
        d.image,
        {
          days: d.days,
          nights: Math.max(d.days - 1, 0),
          title: d.title,
          tagline: d.tagline,
          fromPrice: d.fromPrice,
        },
      ),
    );
  }

  // Months from UI
  docs.push(
    doc("month", "all", "All Year", "all", order++, "/images/packages/makkah-1.jpg", {
      short: "All",
    }),
  );
  for (const m of CALENDAR_MONTHS) {
    docs.push(
      doc("month", m.value, m.label, m.value, order++, m.image, {
        short: m.short,
        fromPrice: m.fromPrice,
      }),
    );
  }

  // Cities from UI
  for (const c of CITY_PACKAGES) {
    docs.push(
      doc("city", c.id, c.city, c.city, order++, c.image || c.fallbackImage, {
        title: c.title,
        subtitle: c.subtitle,
        fallbackImage: c.fallbackImage,
      }),
    );
  }

  // Keep packageType / roomSharing for package form helpers
  for (const [i, t] of [
    "Economy",
    "Standard",
    "Premium",
    "Luxury",
    "Family",
    "Couple",
    "Group",
    "Customized",
  ].entries()) {
    docs.push(
      doc("packageType", t.toLowerCase(), t, t, order + i, ""),
    );
  }
  order += 10;

  for (const [i, share] of [
    "Quad Sharing",
    "Triple Sharing",
    "Double Sharing",
    "Twin Sharing",
  ].entries()) {
    docs.push(
      doc(
        "roomSharing",
        share.toLowerCase().replace(/\s+/g, "-"),
        share,
        share,
        order + i,
        "",
      ),
    );
  }

  return docs;
}
