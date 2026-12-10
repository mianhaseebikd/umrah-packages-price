import mongoose, { Schema } from "mongoose";

const FaqSchema = new Schema(
  {
    q: { type: String, default: "" },
    a: { type: String, default: "" },
  },
  { _id: false },
);

const PageSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    pageUrl: { type: String, default: "" },
    h1: { type: String, default: "" },
    shortDescription: { type: String, default: "" },
    description1: { type: String, default: "" },
    description2: { type: String, default: "" },
    description3: { type: String, default: "" },
    faqs: { type: [FaqSchema], default: [] },
    sections: {
      type: Schema.Types.Mixed,
      default: {},
    },
    seo: {
      metaTitle: { type: String, default: "" },
      metaKeywords: { type: String, default: "" },
      metaDescription: { type: String, default: "" },
    },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const Page = mongoose.models.Page || mongoose.model("Page", PageSchema);
