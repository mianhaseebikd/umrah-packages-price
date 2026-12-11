import mongoose, { Schema } from "mongoose";

const FaqSchema = new Schema(
  { q: { type: String, default: "" }, a: { type: String, default: "" } },
  { _id: false },
);

const WhySchema = new Schema(
  { title: { type: String, default: "" }, text: { type: String, default: "" } },
  { _id: false },
);

const HotelSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    city: { type: String, default: "Makkah" },
    stars: { type: String, default: "3" },
    category: { type: String, default: "3-star" },
    categoryLabel: { type: String, default: "3 Star" },
    distance: { type: String, default: "" },
    image: { type: String, default: "/images/packages/makkah-1.jpg" },
    gallery: { type: [String], default: [] },
    tagline: { type: String, default: "" },
    shortFocus: { type: String, default: "" },
    title: { type: String, default: "" },
    eyebrow: { type: String, default: "" },
    heroTitle: { type: String, default: "" },
    description: { type: String, default: "" },
    intro: { type: String, default: "" },
    highlights: { type: [String], default: [] },
    contentHtml: { type: String, default: "" },
    faqs: { type: [FaqSchema], default: [] },
    whyChoose: { type: [WhySchema], default: [] },
    seo: {
      metaTitle: { type: String, default: "" },
      metaDescription: { type: String, default: "" },
      metaKeywords: { type: String, default: "" },
    },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const Hotel =
  mongoose.models.Hotel || mongoose.model("Hotel", HotelSchema);
