import crypto from "node:crypto";
import { getDb } from "./db.ts";
import { BRAND, SEED_EVENTS, type EventCategory } from "./content.ts";

export interface EventRecord {
  id: number;
  slug: string;
  title: string;
  subtitle: string | null;
  category: EventCategory;
  event_type: string;
  timing: string;
  description: string;
  rules: string[];
  min_team_size: number;
  max_team_size: number;
  requires_cc_code: boolean;
  display_order: number;
  is_active: boolean;
  updated_at: string;
}

export interface SiteSettings {
  registration_open: boolean;
  registration_note: string;
  fest_date_note: string;
  venue_note: string;
  college_logo_path: string;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

let seeded = false;

export function ensureSeeded(): void {
  const db = getDb();
  if (seeded) return;

  const now = new Date().toISOString();

  const insertSetting = db.prepare(
    `INSERT OR IGNORE INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)`
  );
  insertSetting.run("registration_open", "false", now);
  insertSetting.run("registration_note", BRAND.registrationNote, now);
  insertSetting.run("fest_date_note", BRAND.festDateNote, now);
  insertSetting.run("venue_note", BRAND.venueNote, now);
  insertSetting.run("college_logo_path", "", now);

  const insertEvent = db.prepare(`
    INSERT OR IGNORE INTO events (
      slug, title, subtitle, category, event_type, timing, description,
      rules_json, min_team_size, max_team_size, requires_cc_code, display_order, is_active, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
  `);

  for (const ev of SEED_EVENTS) {
    insertEvent.run(
      ev.slug,
      ev.title,
      ev.subtitle,
      ev.category,
      ev.event_type,
      ev.timing,
      ev.description,
      JSON.stringify(ev.rules),
      ev.min_team_size,
      ev.max_team_size,
      ev.requires_cc_code ? 1 : 0,
      ev.display_order,
      now
    );
  }

  // Bootstrap admin only from environment variables if no admin user exists
  const adminCountRow = db
    .prepare("SELECT COUNT(*) as count FROM admin_users")
    .get() as { count: number };

  if (adminCountRow.count === 0) {
    const envUser = process.env.ADMIN_USERNAME?.trim();
    const envPass = process.env.ADMIN_PASSWORD;
    if (envUser && envPass && envPass.length >= 8) {
      db.prepare(
        "INSERT OR IGNORE INTO admin_users (username, password_hash, created_at) VALUES (?, ?, ?)"
      ).run(envUser, hashPassword(envPass), now);
    }
  }

  seeded = true;
}

export function getSiteSettings(): SiteSettings {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare("SELECT key, value FROM site_settings")
    .all() as Array<{ key: string; value: string }>;

  const map = new Map<string, string>(rows.map((r) => [r.key, r.value]));

  return {
    registration_open: map.get("registration_open") === "true",
    registration_note: map.get("registration_note") ?? BRAND.registrationNote,
    fest_date_note: map.get("fest_date_note") ?? BRAND.festDateNote,
    venue_note: map.get("venue_note") ?? BRAND.venueNote,
    college_logo_path: map.get("college_logo_path") ?? "",
  };
}

export function getAllEvents(includeInactive = false): EventRecord[] {
  ensureSeeded();
  const db = getDb();
  const sql = includeInactive
    ? "SELECT * FROM events ORDER BY display_order ASC, id ASC"
    : "SELECT * FROM events WHERE is_active = 1 ORDER BY display_order ASC, id ASC";

  const rows = db.prepare(sql).all() as Array<{
    id: number;
    slug: string;
    title: string;
    subtitle: string | null;
    category: EventCategory;
    event_type: string;
    timing: string;
    description: string;
    rules_json: string;
    min_team_size: number;
    max_team_size: number;
    requires_cc_code: number;
    display_order: number;
    is_active: number;
    updated_at: string;
  }>;

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    category: row.category,
    event_type: row.event_type,
    timing: row.timing,
    description: row.description,
    rules: JSON.parse(row.rules_json) as string[],
    min_team_size: row.min_team_size,
    max_team_size: row.max_team_size,
    requires_cc_code: row.requires_cc_code === 1,
    display_order: row.display_order,
    is_active: row.is_active === 1,
    updated_at: row.updated_at,
  }));
}

export function getEventBySlug(slug: string): EventRecord | null {
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM events WHERE slug = ?")
    .get(slug) as
    | {
        id: number;
        slug: string;
        title: string;
        subtitle: string | null;
        category: EventCategory;
        event_type: string;
        timing: string;
        description: string;
        rules_json: string;
        min_team_size: number;
        max_team_size: number;
        requires_cc_code: number;
        display_order: number;
        is_active: number;
        updated_at: string;
      }
    | undefined;

  if (!row) return null;

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    category: row.category,
    event_type: row.event_type,
    timing: row.timing,
    description: row.description,
    rules: JSON.parse(row.rules_json) as string[],
    min_team_size: row.min_team_size,
    max_team_size: row.max_team_size,
    requires_cc_code: row.requires_cc_code === 1,
    display_order: row.display_order,
    is_active: row.is_active === 1,
    updated_at: row.updated_at,
  };
}
