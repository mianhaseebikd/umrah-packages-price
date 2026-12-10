import { connectDB } from "@/lib/db";
import { Page } from "@/models/Page";
import { CMS_PAGE_DEFS, emptyCmsPage } from "@/lib/cmsPageDefaults";

export { CMS_PAGE_DEFS, emptyCmsPage };

export async function getCmsPage(slug) {
  const fallback = emptyCmsPage(slug);
  try {
    await connectDB();
    const item = await Page.findOne({ slug }).lean();
    if (!item) return fallback;
    return {
      ...fallback,
      ...item,
      seo: { ...fallback.seo, ...(item.seo || {}) },
      faqs:
        Array.isArray(item.faqs) && item.faqs.length
          ? item.faqs
          : fallback.faqs,
      h1: item.h1 || fallback.h1,
      shortDescription: item.shortDescription || fallback.shortDescription,
      description1: item.description1 || fallback.description1,
      description2: item.description2 || fallback.description2,
      description3: item.description3 || fallback.description3,
      title: item.title || fallback.title,
      pageUrl: item.pageUrl || fallback.pageUrl,
    };
  } catch {
    return fallback;
  }
}

export async function ensureCmsPagesSeeded() {
  await connectDB();
  for (const def of CMS_PAGE_DEFS) {
    const existing = await Page.findOne({ slug: def.slug }).lean();
    if (!existing) {
      await Page.create({
        ...def,
        sections: def.slug === "home" ? {} : {},
        isPublished: true,
      });
      continue;
    }
    const patch = {};
    const missing = (v) => v === undefined || v === null;
    if (missing(existing.h1) && def.h1) patch.h1 = def.h1;
    if (missing(existing.shortDescription) && def.shortDescription) {
      patch.shortDescription = def.shortDescription;
    }
    if (missing(existing.description1) && def.description1) {
      patch.description1 = def.description1;
    }
    if (missing(existing.description2) && def.description2) {
      patch.description2 = def.description2;
    }
    if (missing(existing.description3) && def.description3) {
      patch.description3 = def.description3;
    }
    if (
      (missing(existing.faqs) ||
        (Array.isArray(existing.faqs) && existing.faqs.length === 0)) &&
      def.faqs?.length
    ) {
      patch.faqs = def.faqs;
    }
    if (missing(existing.seo?.metaKeywords) && def.seo?.metaKeywords) {
      patch.seo = { ...(existing.seo || {}), ...def.seo };
    }
    if (missing(existing.pageUrl) && def.pageUrl) patch.pageUrl = def.pageUrl;
    if (Object.keys(patch).length) {
      await Page.findOneAndUpdate({ slug: def.slug }, { $set: patch });
    }
  }
}
