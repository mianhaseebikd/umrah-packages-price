import mongoose, { Schema } from "mongoose";

const FaqSchema = new Schema(
  { q: { type: String, default: "" }, a: { type: String, default: "" } },
  { _id: false },
);

const WhySchema = new Schema(
  { title: { type: String, default: "" }, text: { type: String, default: "" } },
  { _id: false },
);

const CmsLandingSchema = new Schema(
  {
    type: {
      type: String,
      enum: [
        "package-category",
        "duration",
        "month",
        "city",
        "star",
        "hotel-category",
      ],
      required: true,
      index: true,
    },
    slug: { type: String, required: true, index: true },
    seoSlug: { type: String, required: true, unique: true },
    href: { type: String, default: "" },
    title: { type: String, default: "" },
    eyebrow: { type: String, default: "" },
    heroTitle: { type: String, default: "" },
    shortDescription: { type: String, default: "" },
    description: { type: String, default: "" },
    intro: { type: String, default: "" },
    image: { type: String, default: "/images/packages/makkah-1.jpg" },
    tagline: { type: String, default: "" },
    contentHtml: { type: String, default: "" },
    description1: { type: String, default: "" },
    description2: { type: String, default: "" },
    description3: { type: String, default: "" },
    faqs: { type: [FaqSchema], default: [] },
    whyChoose: { type: [WhySchema], default: [] },
    fromPrice: { type: Number },
    days: { type: Number },
    city: { type: String, default: "" },
    monthValue: { type: String, default: "" },
    monthLabel: { type: String, default: "" },
    starLabel: { type: String, default: "" },
    filter: { type: Schema.Types.Mixed, default: {} },
    seo: {
      metaTitle: { type: String, default: "" },
      metaDescription: { type: String, default: "" },
      metaKeywords: { type: String, default: "" },
    },
    isPublished: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

CmsLandingSchema.index({ type: 1, slug: 1 }, { unique: true });

export const CmsLanding =
  mongoose.models.CmsLanding ||
  mongoose.model("CmsLanding", CmsLandingSchema);
