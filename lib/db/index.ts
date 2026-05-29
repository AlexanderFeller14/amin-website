import "server-only";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

// Lazy singleton. The client is only created on first query, so importing this
// module never throws at build time when DATABASE_URL is absent (route handlers
// and admin pages are dynamic and only run at request time).

declare global {
  var __aminSql: ReturnType<typeof postgres> | undefined;
}

let database: PostgresJsDatabase<typeof schema> | undefined;

function init(): PostgresJsDatabase<typeof schema> {
  if (database) return database;
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and add your Neon connection string.",
    );
  }
  const sql =
    globalThis.__aminSql ??
    postgres(url, {
      max: 1, // serverless friendly; Neon pooled connection handles concurrency
      prepare: false, // required for transaction pooling (pgBouncer/Neon -pooler)
      idle_timeout: 20,
      connect_timeout: 10,
    });
  if (process.env.NODE_ENV !== "production") globalThis.__aminSql = sql;
  database = drizzle(sql, { schema });
  return database;
}

export const db = new Proxy({} as PostgresJsDatabase<typeof schema>, {
  get(_target, prop, receiver) {
    const real = init();
    const value = Reflect.get(real, prop, receiver);
    return typeof value === "function" ? value.bind(real) : value;
  },
});

export { schema };
