import mongoose, { Schema } from "mongoose";

const FaqSchema = new Schema(
  { q: { type: String, default: "" }, a: { type: String, default: "" } },
  { _id: false },
);

const PackageSchema = new Schema(
  {
    legacyId: { type: String, index: true },
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    image: { type: String, default: "/images/packages/makkah-1.jpg" },
    pricePerPerson: { type: Number, required: true },
    originalPrice: { type: Number },
    duration: { type: String, required: true },
    days: { type: Number },
    nights: { type: Number },
    hotelCategory: { type: String, default: "3 Star" },
    roomSharing: { type: String, default: "Quad Sharing" },
    departureCity: { type: String, default: "Lahore" },
    packageType: { type: String, default: "Economy" },
    travelMonth: { type: String, default: "all" },
    travelMonthLabel: { type: String, default: "All Year" },
    makkahHotel: { type: String, default: "" },
    makkahDistance: { type: String, default: "" },
    madinahHotel: { type: String, default: "" },
    madinahDistance: { type: String, default: "" },
    flight: { type: String, default: "" },
    includes: { type: [String], default: [] },
    contentHtml: { type: String, default: "" },
    faqs: { type: [FaqSchema], default: [] },
    tagline: { type: String, default: "" },
    badge: { type: String, default: "" },
    seo: {
      metaTitle: { type: String, default: "" },
      metaDescription: { type: String, default: "" },
      metaKeywords: { type: String, default: "" },
    },
    isPopular: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
    sourceNote: { type: String, default: "" },
  },
  { timestamps: true },
);

export const Package =
  mongoose.models.Package || mongoose.model("Package", PackageSchema);
