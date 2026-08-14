import { isDatabaseConfigured, db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isDatabaseConfigured() || !db) {
    // Mockup / frontend-only mode: no database required
    return Response.json({
      ok: true,
      mode: "mock",
      message: "Database not configured; running in mockup mode",
    });
  }

  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, mode: "live" });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
