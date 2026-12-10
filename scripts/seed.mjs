import { readFileSync } from "fs";
import { resolve } from "path";

// Load .env.local without extra deps
try {
  const envPath = resolve(process.cwd(), ".env.local");
  const raw = readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    const value = trimmed.slice(idx + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
} catch {
  // ignore
}

const { default: mongoose } = await import("mongoose");
const { default: bcrypt } = await import("bcryptjs");

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Missing MONGODB_URI");
  process.exit(1);
}

await mongoose.connect(uri);
console.log("Connected to MongoDB");

const AdminUser =
  mongoose.models.AdminUser ||
  mongoose.model(
    "AdminUser",
    new mongoose.Schema(
      {
        name: String,
        email: { type: String, unique: true },
        passwordHash: String,
      },
      { timestamps: true },
    ),
  );

const Package =
  mongoose.models.Package ||
  mongoose.model(
    "Package",
    new mongoose.Schema({}, { strict: false, timestamps: true }),
  );

const Page =
  mongoose.models.Page ||
  mongoose.model(
    "Page",
    new mongoose.Schema({}, { strict: false, timestamps: true }),
  );

const Setting =
  mongoose.models.Setting ||
  mongoose.model(
    "Setting",
    new mongoose.Schema({}, { strict: false, timestamps: true }),
  );

const { SEED_HOME_PAGE, SEED_PACKAGES, SEED_SETTINGS } = await import(
  "../src/lib/seedData.js"
);

const email = String(process.env.ADMIN_EMAIL || "")
  .trim()
  .toLowerCase();
const password = String(process.env.ADMIN_PASSWORD || "");
if (!email || !password) {
  console.error("Missing ADMIN_EMAIL or ADMIN_PASSWORD");
  process.exit(1);
}
const passwordHash = await bcrypt.hash(password, 10);

await AdminUser.findOneAndUpdate(
  { email },
  { name: "Site Admin", email, passwordHash },
  { upsert: true },
);

for (const pkg of SEED_PACKAGES) {
  await Package.findOneAndUpdate({ slug: pkg.slug }, pkg, { upsert: true });
}

await Page.findOneAndUpdate({ slug: "home" }, SEED_HOME_PAGE, { upsert: true });
await Setting.findOneAndUpdate({ key: "site" }, SEED_SETTINGS, { upsert: true });

console.log(`Seeded admin ${email}`);
console.log(`Seeded ${SEED_PACKAGES.length} packages`);
console.log("Seeded home CMS + settings");
await mongoose.disconnect();
