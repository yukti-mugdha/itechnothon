import { NextResponse } from "next/server";
import { getAllEvents, getSiteSettings } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const events = getAllEvents(false);
    const settings = getSiteSettings();
    return NextResponse.json({ events, settings });
  } catch (err) {
    console.error("GET /api/events failed:", err);
    return NextResponse.json(
      { error: "Unable to load events right now." },
      { status: 500 }
    );
  }
}
