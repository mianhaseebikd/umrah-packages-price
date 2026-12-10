import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Setting } from "@/models/Setting";

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();
    const item =
      (await Setting.findOne({ key: "site" }).lean()) ||
      (await Setting.create({ key: "site" })).toObject();
    return NextResponse.json({ item });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json({ error: "Failed to load settings" }, { status });
  }
}

export async function PUT(request) {
  try {
    await requireAdmin();
    await connectDB();
    const body = await request.json();
    const item = await Setting.findOneAndUpdate({ key: "site" }, body, {
      upsert: true,
      new: true,
    });
    return NextResponse.json({ item });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json({ error: "Save failed" }, { status });
  }
}
