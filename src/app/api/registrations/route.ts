import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded, getEventBySlug, getSiteSettings } from "@/lib/seed";
import { registrationSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { hashIp } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    ensureSeeded();

    const ip = getClientIp(req.headers);
    const rate = checkRateLimit(`reg:${ip}`, 12, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many registration attempts. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
        },
        { status: 429 }
      );
    }

    const settings = getSiteSettings();
    if (!settings.registration_open) {
      return NextResponse.json(
        {
          error:
            "Online registration is currently closed. " +
            settings.registration_note,
        },
        { status: 403 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = registrationSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] ? String(issue.path[0]) : "form";
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ??
            "Please check the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot & anti-bot timing check
    if (data.website_url && data.website_url.length > 0) {
      return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
    }
    if (
      typeof data.form_started_at === "number" &&
      Date.now() - data.form_started_at < 1200
    ) {
      return NextResponse.json(
        { error: "Submission was too fast. Please review your details and submit again." },
        { status: 400 }
      );
    }

    const event = getEventBySlug(data.event_slug);
    if (!event || !event.is_active) {
      return NextResponse.json(
        { error: "Selected event is not available for registration." },
        { status: 404 }
      );
    }

    // Validate team size: participant_name is Member #1 + team_members
    const additionalMembers = data.team_members.filter((m) => m.trim().length > 0);
    const totalTeamSize = 1 + additionalMembers.length;

    if (totalTeamSize < event.min_team_size || totalTeamSize > event.max_team_size) {
      const ruleRange =
        event.min_team_size === event.max_team_size
          ? `exactly ${event.min_team_size} participant${event.min_team_size > 1 ? "s" : ""}`
          : `${event.min_team_size}–${event.max_team_size} participants`;
      return NextResponse.json(
        {
          error: `${event.title} requires ${ruleRange} (counting you as the lead participant). You currently have ${totalTeamSize}.`,
          fieldErrors: {
            team_members: `Team size must be ${ruleRange}.`,
          },
        },
        { status: 400 }
      );
    }

    if (totalTeamSize > 1 && data.team_name.trim().length < 2) {
      return NextResponse.json(
        {
          error: "Please provide a Team Name for your team entry.",
          fieldErrors: { team_name: "Team name is required for team entries." },
        },
        { status: 400 }
      );
    }

    if (event.requires_cc_code && data.cc_code.trim().length < 2) {
      return NextResponse.json(
        {
          error: `CC-code is required during registration for ${event.title}.`,
          fieldErrors: { cc_code: "CC-code is required for INNOVATE X." },
        },
        { status: 400 }
      );
    }

    const db = getDb();

    // Prevent duplicate registrations for the same event by email or phone
    const duplicate = db
      .prepare(
        `SELECT registration_code FROM registrations
         WHERE event_slug = ? AND status != 'cancelled'
           AND (lower(email) = lower(?) OR phone = ?)
         LIMIT 1`
      )
      .get(event.slug, data.email, data.phone) as
      | { registration_code: string }
      | undefined;

    if (duplicate) {
      return NextResponse.json(
        {
          error: `A registration for ${event.title} already exists with this email or phone number (Ref: ${duplicate.registration_code}).`,
        },
        { status: 409 }
      );
    }

    const code = `IT207-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const now = new Date().toISOString();

    db.prepare(
      `INSERT INTO registrations (
        registration_code, event_slug, participant_name, email, phone,
        college, year_of_study, team_name, team_members_json, cc_code,
        technical_notes, status, ip_hash, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?, ?)`
    ).run(
      code,
      event.slug,
      data.participant_name,
      data.email,
      data.phone,
      data.college,
      data.year_of_study,
      totalTeamSize > 1 ? data.team_name : data.team_name || null,
      JSON.stringify(additionalMembers),
      event.requires_cc_code ? data.cc_code : data.cc_code || null,
      data.technical_notes || null,
      hashIp(ip),
      now
    );

    return NextResponse.json(
      {
        success: true,
        registration: {
          registration_code: code,
          event_slug: event.slug,
          event_title: event.title,
          participant_name: data.participant_name,
          team_size: totalTeamSize,
          team_name: totalTeamSize > 1 ? data.team_name : null,
          created_at: now,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/registrations failed:", err);
    return NextResponse.json(
      { error: "Server error while processing registration. Please try again." },
      { status: 500 }
    );
  }
}
