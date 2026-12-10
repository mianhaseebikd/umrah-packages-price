import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Page } from "@/models/Page";
import { ensureCmsPagesSeeded } from "@/lib/cmsPages";

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();
    await ensureCmsPagesSeeded();
    const items = await Page.find().sort({ title: 1 }).lean();
    return NextResponse.json({ items });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json({ error: "Failed to load pages" }, { status });
  }
}

export async function PUT(request) {
  try {
    await requireAdmin();
    await connectDB();
    const body = await request.json();
    if (!body.slug) {
      return NextResponse.json({ error: "slug required" }, { status: 400 });
    }
    const item = await Page.findOneAndUpdate({ slug: body.slug }, body, {
      upsert: true,
      new: true,
    });
    return NextResponse.json({ item });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json({ error: "Save failed" }, { status });
  }
}
