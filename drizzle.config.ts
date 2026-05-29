import { defineConfig } from "drizzle-kit";

// drizzle-kit does not read .env.local automatically. Run migrations with the
// env loaded, e.g.:
//   node --env-file=.env.local node_modules/.bin/drizzle-kit migrate
// (npm scripts db:generate / db:migrate / db:push are wired up for this.)

export default defineConfig({
  schema: "./lib/db/schema.ts",
  out: "./lib/db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
  casing: "snake_case",
});
