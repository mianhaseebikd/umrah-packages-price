import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { AdminUser } from "@/models/AdminUser";
import { Package } from "@/models/Package";
import { Page } from "@/models/Page";
import { Setting } from "@/models/Setting";
import { Hotel } from "@/models/Hotel";
import { CmsLanding } from "@/models/CmsLanding";
import { PackageDefinition } from "@/models/PackageDefinition";
import { CMS_PAGE_DEFS } from "@/lib/cmsPageDefaults";
import {
  buildHotelSeedDocs,
  buildLandingSeedDocs,
  buildPackageSeedDocs,
} from "@/lib/catalogSeed";
import { buildDefinitionSeedDocs } from "@/lib/definitionSeed";
import { SEED_HOME_PAGE, SEED_SETTINGS } from "@/lib/seedData";

export async function runSeed({ reset = false } = {}) {
  await connectDB();

  const email = String(process.env.ADMIN_EMAIL || "")
    .trim()
    .toLowerCase();
  const password = String(process.env.ADMIN_PASSWORD || "");
  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set to seed admin");
  }
  const passwordHash = await bcrypt.hash(password, 10);

  await AdminUser.findOneAndUpdate(
    { email },
    { name: "Site Admin", email, passwordHash },
    { upsert: true, new: true },
  );

  if (reset) {
    await Package.deleteMany({});
    await Page.deleteMany({});
    await Setting.deleteMany({});
    await Hotel.deleteMany({});
    await CmsLanding.deleteMany({});
    await PackageDefinition.deleteMany({});
  }

  const packageDocs = buildPackageSeedDocs();
  for (const pkg of packageDocs) {
    await Package.findOneAndUpdate(
      { $or: [{ slug: pkg.slug }, { legacyId: pkg.legacyId }] },
      pkg,
      { upsert: true, new: true },
    );
  }

  const hotelDocs = buildHotelSeedDocs();
  for (const hotel of hotelDocs) {
    await Hotel.findOneAndUpdate({ slug: hotel.slug }, hotel, {
      upsert: true,
      new: true,
    });
  }

  const landingDocs = buildLandingSeedDocs();
  for (const landing of landingDocs) {
    await CmsLanding.findOneAndUpdate(
      { seoSlug: landing.seoSlug },
      landing,
      { upsert: true, new: true },
    );
  }

  const definitionDocs = buildDefinitionSeedDocs();
  // Refresh core wise definitions so UI catalog stays in sync
  await PackageDefinition.deleteMany({
    type: { $in: ["star", "duration", "month", "city"] },
  });
  for (const def of definitionDocs) {
    await PackageDefinition.findOneAndUpdate(
      { type: def.type, slug: def.slug },
      def,
      { upsert: true, new: true },
    );
  }

  const homeDef = CMS_PAGE_DEFS.find((p) => p.slug === "home");
  await Page.findOneAndUpdate(
    { slug: "home" },
    {
      ...homeDef,
      sections: SEED_HOME_PAGE.sections,
      seo: {
        ...homeDef.seo,
        ...SEED_HOME_PAGE.seo,
        metaKeywords: homeDef.seo.metaKeywords,
      },
      isPublished: true,
    },
    { upsert: true, new: true },
  );

  for (const def of CMS_PAGE_DEFS.filter((p) => p.slug !== "home")) {
    await Page.findOneAndUpdate(
      { slug: def.slug },
      { ...def, isPublished: true },
      { upsert: true, new: true },
    );
  }

  await Setting.findOneAndUpdate({ key: "site" }, SEED_SETTINGS, {
    upsert: true,
    new: true,
  });

  return {
    adminEmail: email,
    packages: packageDocs.length,
    hotels: hotelDocs.length,
    landings: landingDocs.length,
    definitions: definitionDocs.length,
    pages: CMS_PAGE_DEFS.length,
  };
}
