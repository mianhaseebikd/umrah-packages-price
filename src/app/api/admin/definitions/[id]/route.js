import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { PackageDefinition } from "@/models/PackageDefinition";

export async function PUT(request, { params }) {
  try {
    await requireAdmin();
    await connectDB();
    const { id } = await params;
    const body = await request.json();
    const item = await PackageDefinition.findByIdAndUpdate(id, body, {
      new: true,
    });
    if (!item) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ item });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json({ error: "Update failed" }, { status });
  }
}

export async function DELETE(_request, { params }) {
  try {
    await requireAdmin();
    await connectDB();
    const { id } = await params;
    await PackageDefinition.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json({ error: "Delete failed" }, { status });
  }
}
