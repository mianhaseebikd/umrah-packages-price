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
    const message = String(error?.message || error?.errmsg || "");
    const isBadAuth = /bad auth|authentication failed|codeName": "AtlasError"/i.test(
      message,
    );
    const isAtlasIp =
      /IP that isn't whitelisted|Could not connect to any servers|MongooseServerSelectionError|ReplicaSetNoPrimary/i.test(
        message,
      );

    let errorText =
      "Login failed. Check MongoDB connection and admin credentials.";
    if (isBadAuth) {
      errorText =
        "MongoDB Atlas username/password wrong. Open Atlas → Database Access, reset DB user password, then update MONGODB_URI in .env.local and restart npm run dev.";
    } else if (isAtlasIp) {
      errorText =
        "Database unreachable. In MongoDB Atlas → Network Access, allow your current IP (or 0.0.0.0/0 for testing), then try again.";
    }

    return NextResponse.json({ error: errorText }, { status: 500 });
  }
}
