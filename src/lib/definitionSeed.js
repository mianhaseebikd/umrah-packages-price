import { CALENDAR_MONTHS } from "@/lib/packages";
import {
  CITY_PACKAGES,
  DURATION_PACKAGES,
  PACKAGE_CATEGORIES,
} from "@/lib/homeSections";
import { STAR_CATEGORIES } from "@/lib/umrahCategories";

function doc(type, slug, label, value, sortOrder, meta = {}) {
  return {
    type,
    slug,
    label,
    value,
    sortOrder,
    meta,
    isActive: true,
  };
}

export function buildDefinitionSeedDocs() {
  const docs = [];
  let order = 1;

  // Stars: 1–5 + Luxury + UI star categories
  const starList = [
    { slug: "1-star", label: "1 Star", value: "1 Star" },
    { slug: "2-star", label: "2 Star", value: "2 Star" },
    { slug: "3-star", label: "3 Star", value: "3 Star" },
    { slug: "4-star", label: "4 Star", value: "4 Star" },
    { slug: "5-star", label: "5 Star", value: "5 Star" },
    {
      slug: "luxury",
      label: "Luxury",
      value: "Luxury",
      meta: {
        image: "/images/packages/makkah-2.jpg",
        tagline: "The ultimate Umrah experience with luxury.",
      },
    },
  ];

  for (const s of STAR_CATEGORIES) {
    const idx = starList.findIndex((x) => x.slug === s.slug);
    if (idx >= 0) {
      starList[idx].meta = {
        image: s.image,
        tagline: s.tagline,
        title: s.title,
      };
    }
  }

  for (const cat of PACKAGE_CATEGORIES) {
    if (!/star|luxury/i.test(cat.id)) continue;
    const idx = starList.findIndex((x) => x.slug === cat.id);
    if (idx >= 0) {
      starList[idx].meta = {
        ...(starList[idx].meta || {}),
        image: cat.image,
        tagline: cat.tagline,
        features: cat.features,
      };
    }
  }

  for (const s of starList) {
    docs.push(doc("star", s.slug, s.label, s.value, order++, s.meta || {}));
  }

  // Durations — all from UI (3,5,7,10,12,14,15,21,28)
  for (const d of DURATION_PACKAGES) {
    docs.push(
      doc(
        "duration",
        d.id,
        `${d.days} Days / ${Math.max(d.days - 1, 0)} Nights`,
        `${d.days} Days / ${Math.max(d.days - 1, 0)} Nights`,
        order++,
        {
          days: d.days,
          nights: Math.max(d.days - 1, 0),
          title: d.title,
          tagline: d.tagline,
          fromPrice: d.fromPrice,
          image: d.image,
        },
      ),
    );
  }

  // Months — All Year + Jan–Dec from UI
  docs.push(
    doc("month", "all", "All Year", "all", order++, {
      label: "All Year",
      short: "All",
    }),
  );
  for (const m of CALENDAR_MONTHS) {
    docs.push(
      doc("month", m.value, m.label, m.value, order++, {
        label: m.label,
        short: m.short,
        fromPrice: m.fromPrice,
        image: m.image,
      }),
    );
  }

  // Cities — all from UI
  for (const c of CITY_PACKAGES) {
    docs.push(
      doc("city", c.id, c.city, c.city, order++, {
        city: c.city,
        title: c.title,
        subtitle: c.subtitle,
        image: c.image,
        fallbackImage: c.fallbackImage,
      }),
    );
  }

  // Package types used on site
  for (const [i, t] of [
    "Economy",
    "Standard",
    "Premium",
    "Luxury",
    "Family",
    "Couple",
    "Group",
    "Ramadan",
    "Customized",
    "December",
  ].entries()) {
    docs.push(
      doc(
        "packageType",
        t.toLowerCase(),
        t,
        t,
        order + i,
      ),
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
      ),
    );
  }

  return docs;
}
