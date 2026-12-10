import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Package } from "@/models/Package";

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const month = searchParams.get("month");
    const limit = Number(searchParams.get("limit") || 24);

    const query = { isActive: true };
    if (month && month !== "all") {
      query.$or = [{ travelMonth: month }, { travelMonth: "all" }];
    }

    const items = await Package.find(query)
      .sort({ sortOrder: 1, pricePerPerson: 1 })
      .limit(limit)
      .lean();

    return NextResponse.json({
      items: items.map((item) => ({
        ...item,
        id: String(item._id),
      })),
    });
  } catch (error) {
    console.error("public packages error", error);
    return NextResponse.json({ items: [], error: "Unavailable" }, { status: 200 });
  }
}
