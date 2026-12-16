import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAllEvents } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const events = getAllEvents(true);
  return NextResponse.json({ events });
}
