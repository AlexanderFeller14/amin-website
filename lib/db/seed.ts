// Idempotent seed: settings row, default working hours, and the admin user.
// Run with: npm run db:seed (loads .env.local).
//
// Uses raw SQL via the postgres client so it runs as a plain Node script with no
// local module imports (Node's native TS loader needs explicit extensions, which
// would conflict with tsc). Defaults mirror lib/booking/config.ts.

import postgres from "postgres";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set (run via npm run db:seed).");
  const adminEmail = process.env.ADMIN_EMAIL ?? null;

  const sql = postgres(url, { max: 1, prepare: false });

  // 1) Settings singleton (id = 1)
  await sql`
    INSERT INTO settings
      (id, duration_min, buffer_before_min, buffer_after_min, lead_time_min, horizon_days, slot_step_min, allowed_formats, timezone, notification_email)
    VALUES
      (1, 45, 15, 15, 1440, 60, 30, ${sql.json(["online", "phone", "office"])}, 'Europe/Zurich', ${adminEmail})
    ON CONFLICT (id) DO NOTHING
  `;

  // 2) Default weekly availability, only if none exists
  const [{ count }] = await sql<{ count: number }[]>`SELECT count(*)::int AS count FROM availability_rules`;
  if (count === 0) {
    const rules: [number, number, number][] = [
      [1, 540, 1080],
      [2, 540, 1080],
      [3, 540, 1080],
      [4, 540, 1080],
      [5, 540, 1020],
    ];
    for (const [weekday, start, end] of rules) {
      await sql`INSERT INTO availability_rules (weekday, start_minute, end_minute) VALUES (${weekday}, ${start}, ${end})`;
    }
    console.log(`Seeded ${rules.length} availability rules.`);
  }

  // 3) Admin user
  if (adminEmail) {
    await sql`INSERT INTO admin_users (email) VALUES (${adminEmail}) ON CONFLICT (email) DO NOTHING`;
    console.log(`Ensured admin user ${adminEmail}.`);
  } else {
    console.warn("ADMIN_EMAIL not set; skipped admin user creation.");
  }

  await sql.end();
  console.log("Seed complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
