import mongoose, { Schema } from "mongoose";

const SettingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "site" },
    siteName: { type: String, default: "UmrahPackagePrice.pk" },
    tagline: {
      type: String,
      default:
        "Find clear Umrah package prices from Pakistan by month, duration and city.",
    },
    phone: { type: String, default: "+92 321 8837423" },
    whatsapp: { type: String, default: "+92 323 2121490" },
    email: { type: String, default: "hello@umrahpackageprice.pk" },
    address: {
      type: String,
      default: "Lahore · Karachi · Islamabad, Pakistan",
    },
    ctaLabel: { type: String, default: "View Packages" },
    social: {
      facebook: { type: String, default: "#" },
      instagram: { type: String, default: "#" },
      youtube: { type: String, default: "#" },
      linkedin: { type: String, default: "#" },
    },
  },
  { timestamps: true },
);

export const Setting =
  mongoose.models.Setting || mongoose.model("Setting", SettingSchema);
