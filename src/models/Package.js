import mongoose, { Schema } from "mongoose";

const PackageSchema = new Schema(
  {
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
    packageType: {
      type: String,
      enum: ["Economy", "Standard", "Premium", "Luxury"],
      default: "Economy",
    },
    travelMonth: { type: String, default: "all" },
    travelMonthLabel: { type: String, default: "All Year" },
    makkahHotel: { type: String, default: "" },
    makkahDistance: { type: String, default: "" },
    madinahHotel: { type: String, default: "" },
    madinahDistance: { type: String, default: "" },
    flight: { type: String, default: "" },
    includes: { type: [String], default: [] },
    isPopular: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
    sourceNote: { type: String, default: "" },
  },
  { timestamps: true },
);

export const Package =
  mongoose.models.Package || mongoose.model("Package", PackageSchema);
