import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { requireAdmin } from "@/lib/auth";

const ALLOWED = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
]);

export async function POST(request) {
  try {
    await requireAdmin();
    const form = await request.formData();
    const file = form.get("file");
    const folder = String(form.get("folder") || "definitions").replace(
      /[^a-z0-9/_-]/gi,
      "",
    );

    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "file required" }, { status: 400 });
    }
    if (!ALLOWED.has(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WEBP, GIF allowed" },
        { status: 400 },
      );
    }
    if (file.size > 2 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Max image size is 2MB" },
        { status: 400 },
      );
    }

    const ext =
      path.extname(file.name || "").toLowerCase() ||
      (file.type === "image/png"
        ? ".png"
        : file.type === "image/webp"
          ? ".webp"
          : file.type === "image/gif"
            ? ".gif"
            : ".jpg");
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
    const relDir = path.join("images", "uploads", folder);
    const absDir = path.join(process.cwd(), "public", relDir);
    await mkdir(absDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    const absPath = path.join(absDir, safeName);
    await writeFile(absPath, buffer);

    const publicPath = `/${relDir.replace(/\\/g, "/")}/${safeName}`;
    return NextResponse.json({ path: publicPath });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json(
      { error: error.message || "Upload failed" },
      { status },
    );
  }
}
