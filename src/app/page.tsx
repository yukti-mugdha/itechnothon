import fs from "node:fs";
import path from "node:path";
import { getAllEvents, getSiteSettings } from "@/lib/seed";
import { FestClientShell } from "@/components/FestClientShell";

export const dynamic = "force-dynamic";

function resolveCollegeLogoPath(dbPath: string): string {
  if (dbPath && dbPath.trim().length > 0) {
    return dbPath;
  }
  const candidates = [
    "assets/college-logo.png",
    "assets/college-logo.jpg",
    "assets/college-logo.webp",
    "assets/college-logo.svg",
    "uploads/college-logo.png",
    "uploads/college-logo.jpg",
    "uploads/college-logo.webp",
  ];
  for (const rel of candidates) {
    const abs = path.resolve(process.cwd(), "public", rel);
    if (fs.existsSync(abs)) {
      return `/${rel}`;
    }
  }
  return "";
}

export default function HomePage() {
  const events = getAllEvents(false);
  const settings = getSiteSettings();
  const resolvedLogoPath = resolveCollegeLogoPath(settings.college_logo_path);

  return (
    <FestClientShell
      events={events}
      settings={settings}
      resolvedLogoPath={resolvedLogoPath}
    />
  );
}
