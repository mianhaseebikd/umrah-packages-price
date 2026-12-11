import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { CmsLanding } from "@/models/CmsLanding";

export async function GET(request) {
  try {
    await requireAdmin();
    await connectDB();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const query = type ? { type } : {};
    const items = await CmsLanding.find(query)
      .sort({ type: 1, sortOrder: 1, title: 1 })
      .lean();
    return NextResponse.json({ items });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json({ error: "Failed to load landings" }, { status });
  }
}

export async function PUT(request) {
  try {
    await requireAdmin();
    await connectDB();
    const body = await request.json();
    if (!body.seoSlug || !body.type || !body.slug) {
      return NextResponse.json(
        { error: "type, slug and seoSlug required" },
        { status: 400 },
      );
    }
    const item = await CmsLanding.findOneAndUpdate(
      { seoSlug: body.seoSlug },
      body,
      { upsert: true, new: true },
    );
    return NextResponse.json({ item });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json({ error: "Save failed" }, { status });
  }
}
