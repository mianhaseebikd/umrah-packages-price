import {
  CITY_CATEGORIES,
  DURATION_CATEGORIES,
  MONTH_CATEGORIES,
  STAR_CATEGORIES,
  STYLE_CATEGORIES,
} from "@/lib/umrahCategories";
import { HOTEL_CATEGORIES, getHotelCategory } from "@/lib/hotels";

export const RESERVED_SEO_SLUGS = new Set([
  "about",
  "contact",
  "umrah",
  "hotels",
  "guides",
  "packages",
  "compare",
  "search",
  "terms",
  "privacy",
  "admin",
  "api",
  "favicon.ico",
]);

export function styleSeoSlug(slug) {
  return `${slug}-umrah-package`;
}

export function durationSeoSlug(slugOrDays) {
  const raw = String(slugOrDays);
  const days = raw.replace(/-days$/i, "");
  return `${days}-days-umrah-package`;
}

export function citySeoSlug(slug) {
  return `${slug}-umrah-package`;
}

export function monthSeoSlug(slug) {
  return `${slug}-umrah-package`;
}

export function hotelCategorySeoSlug(slug) {
  return `${slug}-umrah-hotels`;
}

export function getAllUmrahSeoEntries() {
  const style = STYLE_CATEGORIES.map((item) => ({
    kind: "umrah",
    seoSlug: item.seoSlug,
    category: item,
  }));
  const duration = DURATION_CATEGORIES.map((item) => ({
    kind: "umrah",
    seoSlug: item.seoSlug,
    category: item,
  }));
  const city = CITY_CATEGORIES.map((item) => ({
    kind: "umrah",
    seoSlug: item.seoSlug,
    category: item,
  }));
  const month = MONTH_CATEGORIES.map((item) => ({
    kind: "umrah",
    seoSlug: item.seoSlug,
    category: item,
  }));
  // Star pages share SEO slugs with style (3/4/5-star) — skip duplicates.
  const styleSlugs = new Set(style.map((item) => item.seoSlug));
  const star = STAR_CATEGORIES.filter((item) => !styleSlugs.has(item.seoSlug)).map(
    (item) => ({
      kind: "umrah",
      seoSlug: item.seoSlug,
      category: item,
    }),
  );

  return [...style, ...duration, ...city, ...month, ...star];
}

export function getAllHotelCategorySeoEntries() {
  return HOTEL_CATEGORIES.map((item) => ({
    kind: "hotel-category",
    seoSlug: hotelCategorySeoSlug(item.slug),
    category: getHotelCategory(item.slug),
  })).filter((item) => item.category);
}

export function getSeoPage(seoSlug) {
  if (!seoSlug || RESERVED_SEO_SLUGS.has(seoSlug)) return null;

  const umrah = getAllUmrahSeoEntries().find((item) => item.seoSlug === seoSlug);
  if (umrah) return umrah;

  const hotel = getAllHotelCategorySeoEntries().find(
    (item) => item.seoSlug === seoSlug,
  );
  if (hotel) return hotel;

  return null;
}

export function getAllSeoStaticParams() {
  const seen = new Set();
  const params = [];
  for (const item of [
    ...getAllUmrahSeoEntries(),
    ...getAllHotelCategorySeoEntries(),
  ]) {
    if (seen.has(item.seoSlug)) continue;
    seen.add(item.seoSlug);
    params.push({ seoSlug: item.seoSlug });
  }
  return params;
}
