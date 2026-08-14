import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

function getDatabaseUrl(): string | undefined {
  return process.env.DATABASE_URL;
}

function createPool(): Pool {
  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }
  return new Pool({
    connectionString: databaseUrl,
  });
}

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  // Only create the pool when DATABASE_URL is present (avoids build-time crash)
  (getDatabaseUrl()
    ? (globalForDb.__arenaNextJsPostgresqlPool = createPool())
    : (null as unknown as Pool));

export const db = getDatabaseUrl()
  ? drizzle(pool)
  : (null as unknown as ReturnType<typeof drizzle>);

/** Returns true when a real DATABASE_URL is configured */
export function isDatabaseConfigured(): boolean {
  return Boolean(getDatabaseUrl());
}
