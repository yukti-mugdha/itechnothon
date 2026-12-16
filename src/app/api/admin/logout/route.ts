import { NextResponse } from "next/server";
import { getClearedAdminCookieConfig } from "@/lib/auth";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(getClearedAdminCookieConfig());
  return res;
}
