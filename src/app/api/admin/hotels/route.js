import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Hotel } from "@/models/Hotel";

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();
    const items = await Hotel.find().sort({ sortOrder: 1, name: 1 }).lean();
    return NextResponse.json({ items });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json({ error: "Failed to load hotels" }, { status });
  }
}

export async function POST(request) {
  try {
    await requireAdmin();
    await connectDB();
    const body = await request.json();
    if (!body.slug || !body.name) {
      return NextResponse.json(
        { error: "slug and name required" },
        { status: 400 },
      );
    }
    const item = await Hotel.create(body);
    return NextResponse.json({ item });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json({ error: "Create failed" }, { status });
  }
}
