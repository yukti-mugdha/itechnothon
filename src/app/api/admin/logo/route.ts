import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";

function detectImageExtension(buf: Buffer): "png" | "jpg" | "webp" | null {
  if (buf.length < 12) return null;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return "png";
  }
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "jpg";
  }
  // WEBP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }
  return null;
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  ensureSeeded();

  try {
    const formData = await req.formData();
    const file = formData.get("logo");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please select an image file (PNG, JPG, or WebP)." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > 3 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Logo file must be under 3 MB." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buf = Buffer.from(arrayBuffer);
    const ext = detectImageExtension(buf);
    if (!ext) {
      return NextResponse.json(
        { error: "Unsupported image format. Please upload a valid PNG, JPG, or WebP file." },
        { status: 400 }
      );
    }

    const uploadDir = path.resolve(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Remove older uploaded logos
    for (const oldExt of ["png", "jpg", "webp"]) {
      const oldPath = path.join(uploadDir, `college-logo.${oldExt}`);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    const filename = `college-logo.${ext}`;
    fs.writeFileSync(path.join(uploadDir, filename), buf);

    const publicUrl = `/uploads/${filename}?v=${Date.now()}`;
    const db = getDb();
    db.prepare(
      `INSERT INTO site_settings (key, value, updated_at)
       VALUES ('college_logo_path', ?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
    ).run(publicUrl, new Date().toISOString());

    revalidatePath("/");
    return NextResponse.json({ college_logo_path: publicUrl });
  } catch (err) {
    console.error("POST /api/admin/logo failed:", err);
    return NextResponse.json(
      { error: "Failed to upload college logo." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  ensureSeeded();
  const uploadDir = path.resolve(process.cwd(), "public", "uploads");
  for (const ext of ["png", "jpg", "webp"]) {
    const filePath = path.join(uploadDir, `college-logo.${ext}`);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }

  const db = getDb();
  db.prepare(
    `INSERT INTO site_settings (key, value, updated_at)
     VALUES ('college_logo_path', '', ?)
     ON CONFLICT(key) DO UPDATE SET value = '', updated_at = excluded.updated_at`
  ).run(new Date().toISOString());

  revalidatePath("/");
  return NextResponse.json({ college_logo_path: "" });
}
