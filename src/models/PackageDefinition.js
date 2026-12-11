import mongoose, { Schema } from "mongoose";

const PackageDefinitionSchema = new Schema(
  {
    type: {
      type: String,
      enum: ["star", "duration", "month", "city", "packageType", "roomSharing"],
      required: true,
      index: true,
    },
    slug: { type: String, required: true },
    label: { type: String, required: true },
    value: { type: String, required: true },
    image: { type: String, default: "" },
    meta: { type: Schema.Types.Mixed, default: {} },
    sortOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

PackageDefinitionSchema.index({ type: 1, slug: 1 }, { unique: true });
PackageDefinitionSchema.index({ type: 1, value: 1 });

export const PackageDefinition =
  mongoose.models.PackageDefinition ||
  mongoose.model("PackageDefinition", PackageDefinitionSchema);
