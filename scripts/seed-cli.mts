import { getDb } from "../src/lib/db.ts";
import { ensureSeeded, hashPassword } from "../src/lib/seed.ts";

function main() {
  ensureSeeded();
  const db = getDb();

  const args = process.argv.slice(2);
  const userFlagIdx = args.indexOf("--admin-user");
  const passFlagIdx = args.indexOf("--admin-pass");

  const username =
    (userFlagIdx !== -1 ? args[userFlagIdx + 1] : undefined) ||
    process.env.ADMIN_USERNAME?.trim();
  const password =
    (passFlagIdx !== -1 ? args[passFlagIdx + 1] : undefined) ||
    process.env.ADMIN_PASSWORD;

  if (username && password) {
    if (password.length < 8) {
      console.error("Error: Admin password must be at least 8 characters.");
      process.exit(1);
    }
    const now = new Date().toISOString();
    const existing = db
      .prepare("SELECT id FROM admin_users WHERE username = ?")
      .get(username) as { id: number } | undefined;

    if (existing) {
      db.prepare("UPDATE admin_users SET password_hash = ? WHERE id = ?").run(
        hashPassword(password),
        existing.id
      );
      console.log(`Updated password for admin user "${username}".`);
    } else {
      db.prepare(
        "INSERT INTO admin_users (username, password_hash, created_at) VALUES (?, ?, ?)"
      ).run(username, hashPassword(password), now);
      console.log(`Created admin user "${username}".`);
    }
  } else {
    console.log(
      "Database seeded with all 15 events and default settings. Pass --admin-user <user> --admin-pass <pass> or set ADMIN_USERNAME/ADMIN_PASSWORD to create an admin account."
    );
  }
}

main();
