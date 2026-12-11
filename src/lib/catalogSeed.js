import {
  UMRAH_PACKAGES,
  getPackageDays,
  getPackageDetail,
  getPackageSlug,
} from "@/lib/packages";
import {
  HOTELS,
  HOTEL_CATEGORIES,
  getHotelBySlug,
  getHotelCategory,
} from "@/lib/hotels";
import {
  CITY_CATEGORIES,
  DURATION_CATEGORIES,
  MONTH_CATEGORIES,
  STAR_CATEGORIES,
  STYLE_CATEGORIES,
} from "@/lib/umrahCategories";

function landingFromCategory(category, type, sortOrder, filter = {}) {
  return {
    type,
    slug: category.slug,
    seoSlug: category.seoSlug,
    href: category.href || `/${category.seoSlug}`,
    title: category.title || "",
    eyebrow: category.eyebrow || "",
    heroTitle: category.heroTitle || category.title || "",
    shortDescription: category.description || "",
    description: category.description || "",
    intro: category.intro || "",
    image: category.image || "/images/packages/makkah-1.jpg",
    tagline: category.tagline || "",
    contentHtml: category.contentHtml || "",
    description1: category.contentHtml || "",
    description2: "",
    description3: "",
    faqs: category.faqs || [],
    whyChoose: category.whyChoose || [],
    fromPrice: category.fromPrice ?? null,
    days: category.days || null,
    city: category.city || "",
    monthValue: category.monthValue || "",
    monthLabel: category.monthLabel || "",
    starLabel: category.starLabel || "",
    filter,
    seo: {
      metaTitle: `${category.heroTitle || category.title} | UmrahPackagePrice.pk`,
      metaDescription: category.description || "",
      metaKeywords: "",
    },
    isPublished: true,
    sortOrder,
  };
}

export function buildPackageSeedDocs() {
  return UMRAH_PACKAGES.map((pkg, index) => {
    const detail = getPackageDetail(pkg);
    const days = getPackageDays(pkg);
    return {
      legacyId: pkg.id,
      slug: getPackageSlug(pkg),
      title: pkg.title,
      image: pkg.image,
      pricePerPerson: pkg.pricePerPerson,
      originalPrice: Math.round(pkg.pricePerPerson * 1.15),
      duration: pkg.duration,
      days,
      nights: Math.max(days - 1, 0),
      hotelCategory: pkg.hotelCategory,
      roomSharing: pkg.roomSharing,
      departureCity: pkg.departureCity,
      packageType: pkg.packageType,
      travelMonth: pkg.travelMonth || "all",
      travelMonthLabel: pkg.travelMonthLabel || "All Year",
      makkahHotel: pkg.makkahHotel,
      makkahDistance: pkg.makkahDistance,
      madinahHotel: pkg.madinahHotel,
      madinahDistance: pkg.madinahDistance,
      flight: pkg.flight,
      includes: pkg.includes || [],
      contentHtml: detail.contentHtml || "",
      faqs: detail.faqs || [],
      tagline: detail.tagline || "",
      badge: detail.badge || "",
      seo: {
        metaTitle: `${pkg.title} | UmrahPackagePrice.pk`,
        metaDescription: `${pkg.title} — starting from PKR ${Number(pkg.pricePerPerson).toLocaleString("en-PK")} per person.`,
        metaKeywords: `${pkg.departureCity}, ${pkg.packageType}, ${pkg.duration}`,
      },
      isPopular: index < 6,
      isActive: true,
      sortOrder: index + 1,
      sourceNote: "Imported from static UMRAH_PACKAGES catalog",
    };
  });
}

export function buildHotelSeedDocs() {
  return HOTELS.map((hotel, index) => {
    const detail = getHotelBySlug(hotel.slug);
    return {
      slug: hotel.slug,
      name: hotel.name,
      city: hotel.city,
      stars: hotel.stars,
      category: hotel.category,
      categoryLabel: hotel.categoryLabel,
      distance: hotel.distance,
      image: hotel.image,
      gallery: hotel.gallery || [],
      tagline: hotel.tagline,
      shortFocus: hotel.shortFocus,
      title: hotel.title,
      eyebrow: hotel.eyebrow,
      heroTitle: hotel.heroTitle,
      description: hotel.description,
      intro: hotel.intro,
      highlights: hotel.highlights || [],
      contentHtml: detail?.contentHtml || "",
      faqs: detail?.faqs || [],
      whyChoose: detail?.whyChoose || [],
      seo: {
        metaTitle: `${hotel.name} | Umrah Hotels | UmrahPackagePrice.pk`,
        metaDescription: hotel.description || "",
        metaKeywords: `${hotel.name}, ${hotel.city}, umrah hotel`,
      },
      isActive: true,
      sortOrder: index + 1,
    };
  });
}

export function buildLandingSeedDocs() {
  const docs = [];
  let order = 1;

  for (const item of STYLE_CATEGORIES) {
    docs.push(
      landingFromCategory(item, "package-category", order++, {
        styleSlug: item.slug,
      }),
    );
  }
  for (const item of DURATION_CATEGORIES) {
    docs.push(
      landingFromCategory(item, "duration", order++, {
        days: item.days,
      }),
    );
  }
  for (const item of CITY_CATEGORIES) {
    docs.push(
      landingFromCategory(item, "city", order++, {
        city: item.city || item.slug,
      }),
    );
  }
  for (const item of MONTH_CATEGORIES) {
    docs.push(
      landingFromCategory(item, "month", order++, {
        monthValue: item.monthValue,
      }),
    );
  }
  const styleSeo = new Set(STYLE_CATEGORIES.map((i) => i.seoSlug));
  for (const item of STAR_CATEGORIES) {
    if (styleSeo.has(item.seoSlug)) continue;
    docs.push(
      landingFromCategory(item, "star", order++, {
        starLabel: item.starLabel,
      }),
    );
  }
  for (const cat of HOTEL_CATEGORIES) {
    const full = getHotelCategory(cat.slug);
    if (!full) continue;
    docs.push(
      landingFromCategory(full, "hotel-category", order++, {
        hotelCategory: cat.slug,
      }),
    );
  }

  return docs;
}
