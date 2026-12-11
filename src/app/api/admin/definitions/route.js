import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { PackageDefinition } from "@/models/PackageDefinition";
import { buildDefinitionSeedDocs } from "@/lib/definitionSeed";

async function ensureDefinitions() {
  const count = await PackageDefinition.countDocuments();
  if (count > 0) return;
  const docs = buildDefinitionSeedDocs();
  if (docs.length) await PackageDefinition.insertMany(docs);
}

export async function GET(request) {
  try {
    await requireAdmin();
    await connectDB();
    await ensureDefinitions();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const query = type ? { type } : {};
    const items = await PackageDefinition.find(query)
      .sort({ type: 1, sortOrder: 1, label: 1 })
      .lean();
    return NextResponse.json({ items });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json(
      { error: "Failed to load definitions" },
      { status },
    );
  }
}

export async function POST(request) {
  try {
    await requireAdmin();
    await connectDB();
    const body = await request.json();
    if (!body.type || !body.label || !body.value) {
      return NextResponse.json(
        { error: "type, label and value required" },
        { status: 400 },
      );
    }
    const slug =
      body.slug ||
      String(body.value)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    const item = await PackageDefinition.create({
      ...body,
      slug,
      sortOrder: Number(body.sortOrder) || 0,
      isActive: body.isActive !== false,
      meta: body.meta || {},
    });
    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json(
      { error: error.message || "Create failed" },
      { status },
    );
  }
}
