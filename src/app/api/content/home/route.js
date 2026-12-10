import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Page } from "@/models/Page";
import { Setting } from "@/models/Setting";
import { Package } from "@/models/Package";

export async function GET() {
  try {
    await connectDB();
    const [page, settings, packages] = await Promise.all([
      Page.findOne({ slug: "home", isPublished: true }).lean(),
      Setting.findOne({ key: "site" }).lean(),
      Package.find({ isActive: true }).sort({ sortOrder: 1 }).limit(12).lean(),
    ]);

    return NextResponse.json({
      page,
      settings,
      packages: (packages || []).map((item) => ({
        ...item,
        id: String(item._id),
      })),
    });
  } catch (error) {
    console.error("home content error", error);
    return NextResponse.json({ page: null, settings: null, packages: [] });
  }
}
