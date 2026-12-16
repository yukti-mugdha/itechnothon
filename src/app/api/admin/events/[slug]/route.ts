import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { ensureSeeded, getEventBySlug } from "@/lib/seed";
import { eventUpdateSchema } from "@/lib/validation";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  ensureSeeded();
  const { slug } = await context.params;
  const existing = getEventBySlug(slug);
  if (!existing) {
    return NextResponse.json({ error: "Event not found." }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = eventUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid event data." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  if (d.min_team_size > d.max_team_size) {
    return NextResponse.json(
      { error: "Minimum team size cannot exceed maximum team size." },
      { status: 400 }
    );
  }

  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    `UPDATE events
     SET title = ?, subtitle = ?, category = ?, event_type = ?, timing = ?,
         description = ?, rules_json = ?, min_team_size = ?, max_team_size = ?,
         requires_cc_code = ?, is_active = ?, updated_at = ?
     WHERE slug = ?`
  ).run(
    d.title,
    d.subtitle || null,
    d.category,
    d.event_type,
    d.timing,
    d.description,
    JSON.stringify(d.rules),
    d.min_team_size,
    d.max_team_size,
    d.requires_cc_code ? 1 : 0,
    d.is_active ? 1 : 0,
    now,
    slug
  );

  revalidatePath("/");
  return NextResponse.json({ event: getEventBySlug(slug) });
}
