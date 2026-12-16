import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  ensureSeeded();
  const db = getDb();
  const adminCount = (
    db.prepare("SELECT COUNT(*) as count FROM admin_users").get() as {
      count: number;
    }
  ).count;

  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      {
        authenticated: false,
        hasConfiguredAdmin:
          adminCount > 0 ||
          Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD),
      },
      { status: 401 }
    );
  }

  return NextResponse.json({
    authenticated: true,
    username: session.username,
    hasConfiguredAdmin: true,
  });
}
