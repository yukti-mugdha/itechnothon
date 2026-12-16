import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

function csvCell(value: unknown): string {
  const raw = value == null ? "" : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  ensureSeeded();
  const db = getDb();

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim().toLowerCase() ?? "";
  const eventFilter = searchParams.get("event")?.trim() ?? "";
  const categoryFilter = searchParams.get("category")?.trim() ?? "";
  const statusFilter = searchParams.get("status")?.trim() ?? "";
  const format = searchParams.get("format")?.trim() ?? "json";

  const conditions: string[] = [];
  const params: Array<string> = [];

  if (eventFilter && eventFilter !== "all") {
    conditions.push("r.event_slug = ?");
    params.push(eventFilter);
  }
  if (categoryFilter && categoryFilter !== "all") {
    conditions.push("e.category = ?");
    params.push(categoryFilter);
  }
  if (statusFilter && statusFilter !== "all") {
    conditions.push("r.status = ?");
    params.push(statusFilter);
  }
  if (q) {
    conditions.push(
      `(lower(r.registration_code) LIKE ? OR lower(r.participant_name) LIKE ? OR lower(r.email) LIKE ? OR lower(r.phone) LIKE ? OR lower(r.college) LIKE ? OR lower(COALESCE(r.team_name, '')) LIKE ? OR lower(COALESCE(r.cc_code, '')) LIKE ?)`
    );
    const like = `%${q}%`;
    params.push(like, like, like, like, like, like, like);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const rows = db
    .prepare(
      `SELECT r.*, e.title as event_title, e.category as event_category
       FROM registrations r
       LEFT JOIN events e ON e.slug = r.event_slug
       ${whereClause}
       ORDER BY r.created_at DESC`
    )
    .all(...params) as Array<{
    id: number;
    registration_code: string;
    event_slug: string;
    event_title: string | null;
    event_category: string | null;
    participant_name: string;
    email: string;
    phone: string;
    college: string;
    year_of_study: string;
    team_name: string | null;
    team_members_json: string;
    cc_code: string | null;
    technical_notes: string | null;
    status: string;
    created_at: string;
  }>;

  const formatted = rows.map((row) => {
    let members: string[] = [];
    try {
      members = JSON.parse(row.team_members_json) as string[];
    } catch {
      members = [];
    }
    return {
      id: row.id,
      registration_code: row.registration_code,
      event_slug: row.event_slug,
      event_title: row.event_title ?? row.event_slug,
      event_category: row.event_category ?? "",
      participant_name: row.participant_name,
      email: row.email,
      phone: row.phone,
      college: row.college,
      year_of_study: row.year_of_study,
      team_name: row.team_name ?? "",
      team_members: members,
      team_size: 1 + members.length,
      cc_code: row.cc_code ?? "",
      technical_notes: row.technical_notes ?? "",
      status: row.status,
      created_at: row.created_at,
    };
  });

  if (format === "csv") {
    const header = [
      "Registration Code",
      "Event",
      "Category",
      "Lead Participant",
      "Email",
      "Phone",
      "College",
      "Year",
      "Team Size",
      "Team Name",
      "Additional Team Members",
      "CC-Code",
      "Technical / Stage Notes",
      "Status",
      "Submitted At",
    ].map(csvCell);

    const lines = [
      header.join(","),
      ...formatted.map((r) =>
        [
          r.registration_code,
          r.event_title,
          r.event_category,
          r.participant_name,
          r.email,
          r.phone,
          r.college,
          r.year_of_study,
          r.team_size,
          r.team_name,
          r.team_members.join("; "),
          r.cc_code,
          r.technical_notes,
          r.status,
          r.created_at,
        ]
          .map(csvCell)
          .join(",")
      ),
    ];

    return new NextResponse(lines.join("\r\n"), {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="itechnothon207-registrations.csv"`,
        "Cache-Control": "no-store",
      },
    });
  }

  return NextResponse.json({ registrations: formatted });
}
