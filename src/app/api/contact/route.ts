import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { hashIp } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    ensureSeeded();

    const ip = getClientIp(req.headers);
    const rate = checkRateLimit(`contact:${ip}`, 8, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many messages sent. Please wait ${rate.retryAfterSeconds} seconds or email eventsitechnothon2025@gmail.com directly.`,
        },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid inquiry details." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website_url && data.website_url.length > 0) {
      return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
    }
    if (
      typeof data.form_started_at === "number" &&
      Date.now() - data.form_started_at < 1200
    ) {
      return NextResponse.json(
        { error: "Submission was too fast. Please try again." },
        { status: 400 }
      );
    }

    const db = getDb();
    const now = new Date().toISOString();
    db.prepare(
      `INSERT INTO contact_messages (name, email, subject, message, ip_hash, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(data.name, data.email, data.subject, data.message, hashIp(ip), now);

    return NextResponse.json(
      {
        success: true,
        message:
          "Your inquiry has been recorded for the organising team. You can also reach us directly at eventsitechnothon2025@gmail.com.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/contact failed:", err);
    return NextResponse.json(
      { error: "Unable to record inquiry right now." },
      { status: 500 }
    );
  }
}
