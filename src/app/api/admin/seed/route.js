import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { runSeed } from "@/lib/seed";

export async function POST(request) {
  try {
    await requireAdmin();
    const body = await request.json().catch(() => ({}));
    const result = await runSeed({ reset: Boolean(body.reset) });
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json(
      { error: status === 401 ? "Unauthorized" : "Seed failed" },
      { status },
    );
  }
}
