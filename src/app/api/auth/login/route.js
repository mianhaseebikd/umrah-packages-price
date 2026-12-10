import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { createAdminSession } from "@/lib/auth";
import { AdminUser } from "@/models/AdminUser";
import { runSeed } from "@/lib/seed";

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 },
      );
    }

    await connectDB();

    let user = await AdminUser.findOne({ email });
    if (!user) {
      // First login bootstrap: create admin from env if matching
      if (
        email === (process.env.ADMIN_EMAIL || "").toLowerCase() &&
        password === process.env.ADMIN_PASSWORD
      ) {
        await runSeed({ reset: false });
        user = await AdminUser.findOne({ email });
      }
    }

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    await createAdminSession({
      id: String(user._id),
      email: user.email,
      name: user.name,
    });

    return NextResponse.json({
      ok: true,
      user: { email: user.email, name: user.name },
    });
  } catch (error) {
    console.error("login error", error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
