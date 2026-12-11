import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { PackageDefinition } from "@/models/PackageDefinition";
import {
  STAR_WISE_SEED,
  buildDefinitionSeedDocs,
} from "@/lib/definitionSeed";

async function ensureDefinitions() {
  const docs = buildDefinitionSeedDocs();
  const coreTypes = ["star", "duration", "month", "city"];

  for (const def of docs.filter((d) => coreTypes.includes(d.type))) {
    await PackageDefinition.findOneAndUpdate(
      { type: def.type, slug: def.slug },
      def,
      { upsert: true, new: true },
    );
  }

  // Remove outdated star-wise rows that are not in the UI catalog
  const starSlugs = STAR_WISE_SEED.map((s) => s.slug);
  await PackageDefinition.deleteMany({
    type: "star",
    slug: { $nin: starSlugs },
  });

  // Keep helper types if missing
  for (const def of docs.filter(
    (d) => d.type === "packageType" || d.type === "roomSharing",
  )) {
    await PackageDefinition.findOneAndUpdate(
      { type: def.type, slug: def.slug },
      { $setOnInsert: def },
      { upsert: true },
    );
  }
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
    if (!body.type || !body.label) {
      return NextResponse.json(
        { error: "type and label required" },
        { status: 400 },
      );
    }
    const slug =
      body.slug ||
      String(body.label)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    const item = await PackageDefinition.create({
      ...body,
      slug,
      value: body.value || body.label,
      image: body.image || body.meta?.image || "",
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
