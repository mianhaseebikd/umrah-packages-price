import mongoose, { Schema } from "mongoose";

const PageSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    sections: {
      type: Schema.Types.Mixed,
      default: {},
    },
    seo: {
      metaTitle: { type: String, default: "" },
      metaDescription: { type: String, default: "" },
    },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const Page = mongoose.models.Page || mongoose.model("Page", PageSchema);
