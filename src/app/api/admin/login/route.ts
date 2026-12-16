import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { ensureSeeded, hashPassword, verifyPassword } from "@/lib/seed";
import {
  createSessionToken,
  getAdminCookieConfig,
} from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const loginSchema = z.object({
  username: z.string().trim().min(1).max(80),
  password: z.string().min(1).max(200),
});

export async function POST(req: NextRequest) {
  try {
    ensureSeeded();

    const ip = getClientIp(req.headers);
    const rate = checkRateLimit(`admin-login:${ip}`, 8, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many login attempts. Try again in ${rate.retryAfterSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    let user = db
      .prepare("SELECT id, username, password_hash FROM admin_users WHERE username = ?")
      .get(parsed.data.username) as
      | { id: number; username: string; password_hash: string }
      | undefined;

    // Also allow bootstrap from env vars if no admin users exist yet
    if (!user) {
      const countRow = db
        .prepare("SELECT COUNT(*) as count FROM admin_users")
        .get() as { count: number };
      const envUser = process.env.ADMIN_USERNAME?.trim();
      const envPass = process.env.ADMIN_PASSWORD;
      if (
        countRow.count === 0 &&
        envUser &&
        envPass &&
        parsed.data.username === envUser &&
        parsed.data.password === envPass
      ) {
        const now = new Date().toISOString();
        const hash = hashPassword(envPass);
        db.prepare(
          "INSERT INTO admin_users (username, password_hash, created_at) VALUES (?, ?, ?)"
        ).run(envUser, hash, now);
        user = { id: 1, username: envUser, password_hash: hash };
      }
    }

    if (!user || !verifyPassword(parsed.data.password, user.password_hash)) {
      return NextResponse.json(
        { error: "Invalid admin username or password." },
        { status: 401 }
      );
    }

    const token = createSessionToken(user.username);
    const res = NextResponse.json({
      authenticated: true,
      username: user.username,
    });
    res.cookies.set(getAdminCookieConfig(token));
    return res;
  } catch (err) {
    console.error("POST /api/admin/login failed:", err);
    return NextResponse.json(
      { error: "Authentication service error." },
      { status: 500 }
    );
  }
}
