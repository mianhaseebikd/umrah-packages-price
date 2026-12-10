import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Package } from "@/models/Package";

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();
    const items = await Package.find().sort({ sortOrder: 1, createdAt: -1 }).lean();
    return NextResponse.json({ items });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json({ error: "Failed to load packages" }, { status });
  }
}

export async function POST(request) {
  try {
    await requireAdmin();
    await connectDB();
    const body = await request.json();
    const created = await Package.create(body);
    return NextResponse.json({ item: created }, { status: 201 });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json(
      { error: error.message || "Failed to create package" },
      { status },
    );
  }
}
