import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { AdminUser } from "@/models/AdminUser";
import { Package } from "@/models/Package";
import { Page } from "@/models/Page";
import { Setting } from "@/models/Setting";
import {
  SEED_HOME_PAGE,
  SEED_PACKAGES,
  SEED_SETTINGS,
} from "@/lib/seedData";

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
  }

  for (const pkg of SEED_PACKAGES) {
    await Package.findOneAndUpdate({ slug: pkg.slug }, pkg, {
      upsert: true,
      new: true,
    });
  }

  await Page.findOneAndUpdate({ slug: SEED_HOME_PAGE.slug }, SEED_HOME_PAGE, {
    upsert: true,
    new: true,
  });

  await Setting.findOneAndUpdate({ key: "site" }, SEED_SETTINGS, {
    upsert: true,
    new: true,
  });

  return {
    adminEmail: email,
    packages: SEED_PACKAGES.length,
    pages: 1,
  };
}
