import { connectDB } from "@/lib/db";
import { Package } from "@/models/Package";
import { Hotel } from "@/models/Hotel";
import { CmsLanding } from "@/models/CmsLanding";
import {
  UMRAH_PACKAGES,
  getPackageDetail,
  getPackageSlug,
  getPackageDays,
} from "@/lib/packages";
import { HOTELS, getHotelBySlug } from "@/lib/hotels";
import { getSeoPage as getStaticSeoPage } from "@/lib/seoRoutes";
import {
  filterPackagesByCity,
  filterPackagesByDuration,
  filterPackagesByMonth,
  filterPackagesByStar,
  filterPackagesByStyle,
} from "@/lib/umrahCategories";

function toPlain(doc) {
  if (!doc) return null;
  const obj = typeof doc.toObject === "function" ? doc.toObject() : { ...doc };
  if (obj._id) obj._id = String(obj._id);
  return obj;
}

export function normalizePackage(doc) {
  if (!doc) return null;
  const plain = toPlain(doc);
  return {
    ...plain,
    id: plain.legacyId || plain.slug,
    includes: Array.isArray(plain.includes) ? plain.includes : [],
    faqs: Array.isArray(plain.faqs) ? plain.faqs : [],
  };
}

export async function getDbPackages({ includeInactive = false } = {}) {
  try {
    await connectDB();
    const query = includeInactive ? {} : { isActive: true };
    const items = await Package.find(query).sort({ sortOrder: 1, title: 1 }).lean();
    if (items.length) return items.map(normalizePackage);
  } catch {
    /* fall through */
  }
  return UMRAH_PACKAGES.map((pkg) => ({
    ...pkg,
    slug: getPackageSlug(pkg),
    days: getPackageDays(pkg),
  }));
}

export async function getDbPackageBySlug(slug) {
  if (!slug) return null;
  try {
    await connectDB();
    const item = await Package.findOne({
      $or: [{ slug }, { legacyId: slug }],
      isActive: true,
    }).lean();
    if (item) return normalizePackage(item);
  } catch {
    /* fall through */
  }
  const fallback =
    UMRAH_PACKAGES.find((pkg) => getPackageSlug(pkg) === slug) ||
    UMRAH_PACKAGES.find((pkg) => pkg.id === slug) ||
    null;
  return fallback
    ? { ...fallback, slug: getPackageSlug(fallback), days: getPackageDays(fallback) }
    : null;
}

export function buildPackageDetailFromDb(pkg) {
  if (!pkg) return null;
  const generated = getPackageDetail(pkg);
  return {
    ...generated,
    ...pkg,
    slug: pkg.slug || generated.slug,
    contentHtml: pkg.contentHtml || generated.contentHtml,
    faqs: pkg.faqs?.length ? pkg.faqs : generated.faqs,
    tagline: pkg.tagline || generated.tagline,
    badge: pkg.badge || generated.badge,
    seo: pkg.seo || {},
  };
}

export async function getDbHotels({ includeInactive = false } = {}) {
  try {
    await connectDB();
    const query = includeInactive ? {} : { isActive: true };
    const items = await Hotel.find(query).sort({ sortOrder: 1, name: 1 }).lean();
    if (items.length) return items.map(toPlain);
  } catch {
    /* fall through */
  }
  return HOTELS;
}

export async function getDbHotelBySlug(slug) {
  if (!slug) return null;
  try {
    await connectDB();
    const item = await Hotel.findOne({ slug, isActive: true }).lean();
    if (item) {
      const plain = toPlain(item);
      if (!plain.contentHtml || !plain.faqs?.length) {
        const generated = getHotelBySlug(slug);
        return {
          ...generated,
          ...plain,
          contentHtml: plain.contentHtml || generated?.contentHtml || "",
          faqs: plain.faqs?.length ? plain.faqs : generated?.faqs || [],
          whyChoose: plain.whyChoose?.length
            ? plain.whyChoose
            : generated?.whyChoose || [],
          gallery: plain.gallery?.length
            ? plain.gallery
            : generated?.gallery || [],
        };
      }
      return plain;
    }
  } catch {
    /* fall through */
  }
  return getHotelBySlug(slug);
}

function filterPackagesForLanding(landing, packages) {
  const filter = landing.filter || {};
  if (landing.type === "duration" || filter.days) {
    return filterPackagesByDuration(filter.days || landing.days);
  }
  if (landing.type === "city" || filter.city) {
    return filterPackagesByCity(filter.city || landing.city || landing.slug);
  }
  if (landing.type === "month" || filter.monthValue) {
    return filterPackagesByMonth(filter.monthValue || landing.monthValue);
  }
  if (landing.type === "star" || filter.starLabel) {
    return filterPackagesByStar(filter.starLabel || landing.starLabel);
  }
  if (landing.type === "package-category" || filter.styleSlug) {
    return filterPackagesByStyle(filter.styleSlug || landing.slug);
  }
  return packages.slice(0, 6);
}

/** Temporarily filter using DB packages by monkey-patching is hard;
 *  so re-run local filters against provided list. */
function filterList(packages, predicate) {
  const seen = new Set();
  return packages.filter((pkg) => {
    const id = pkg.id || pkg.legacyId || pkg.slug;
    if (seen.has(id)) return false;
    if (!predicate(pkg)) return false;
    seen.add(id);
    return true;
  });
}

function applyLandingFilter(landing, packages) {
  const filter = landing.filter || {};
  switch (landing.type) {
    case "duration": {
      const days = Number(filter.days || landing.days);
      const exact = filterList(packages, (pkg) => getPackageDays(pkg) === days);
      if (exact.length) return exact;
      return [...packages]
        .map((pkg) => ({ pkg, diff: Math.abs(getPackageDays(pkg) - days) }))
        .sort((a, b) => a.diff - b.diff || a.pkg.pricePerPerson - b.pkg.pricePerPerson)
        .slice(0, 6)
        .map((x) => x.pkg);
    }
    case "city": {
      const city = String(filter.city || landing.city || landing.slug).toLowerCase();
      const exact = filterList(
        packages,
        (pkg) => String(pkg.departureCity || "").toLowerCase() === city,
      );
      return exact.length
        ? exact
        : [...packages].sort((a, b) => a.pricePerPerson - b.pricePerPerson).slice(0, 6);
    }
    case "month": {
      const month = filter.monthValue || landing.monthValue;
      return filterList(packages, (pkg) => pkg.travelMonth === month);
    }
    case "star": {
      const needle = String(filter.starLabel || landing.starLabel || "")
        .toLowerCase()
        .replace(/\s+/g, "");
      return filterList(packages, (pkg) =>
        String(pkg.hotelCategory || "")
          .toLowerCase()
          .replace(/\s+/g, "")
          .includes(needle.replace("-", "")),
      );
    }
    case "package-category": {
      // reuse style filter against provided list by temporarily using static helpers on mapped list
      const style = filter.styleSlug || landing.slug;
      return filterPackagesByStyle(style).length
        ? // Prefer matching against DB packages when possible
          filterPackagesByStyle(style)
            .map((staticPkg) => {
              const id = staticPkg.id;
              return (
                packages.find((p) => p.id === id || p.legacyId === id) || staticPkg
              );
            })
            .filter(Boolean)
        : packages.slice(0, 6);
    }
    default:
      return packages.slice(0, 6);
  }
}

export async function getDbLandingBySeoSlug(seoSlug) {
  if (!seoSlug) return null;
  try {
    await connectDB();
    const landing = await CmsLanding.findOne({
      seoSlug,
      isPublished: true,
    }).lean();
    if (landing) {
      const packages = await getDbPackages();
      const hotels =
        landing.type === "hotel-category" ? await getDbHotels() : [];
      const filteredPackages =
        landing.type === "hotel-category"
          ? []
          : applyLandingFilter(landing, packages);
      const filteredHotels =
        landing.type === "hotel-category"
          ? hotels.filter((hotel) => {
              const key = landing.filter?.hotelCategory || landing.slug;
              if (key === "makkah") return hotel.city === "Makkah";
              if (key === "madinah") return hotel.city === "Madinah";
              if (key === "luxury") {
                return hotel.category === "luxury" || hotel.stars === "5";
              }
              return hotel.category === key || hotel.slug?.includes(key);
            })
          : [];

      const plain = toPlain(landing);
      return {
        ...plain,
        type: landing.type === "package-category" ? "category" : landing.type,
        description:
          plain.shortDescription || plain.description || plain.intro || "",
        packages: filteredPackages,
        hotels: filteredHotels,
        contentHtml: plain.contentHtml || plain.description1 || "",
      };
    }
  } catch {
    /* fall through */
  }
  return getStaticSeoPage(seoSlug)?.category || null;
}

export async function getDbLandings(type) {
  try {
    await connectDB();
    const query = type ? { type } : {};
    const items = await CmsLanding.find(query)
      .sort({ type: 1, sortOrder: 1, title: 1 })
      .lean();
    if (items.length) return items.map(toPlain);
  } catch {
    /* fall through */
  }
  return [];
}

// silence unused in some trees
void filterPackagesForLanding;
