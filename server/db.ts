import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

// Export `pool` and `db` if a DATABASE_URL is provided. When running locally
// without a database (for quick dev or UI work), these will be `undefined`
// and the application can fall back to an in-memory storage implementation.
export let pool: pg.Pool | undefined;
export let db: any | undefined;

if (process.env.DATABASE_URL) {
  pool = new Pool({ connectionString: process.env.DATABASE_URL });
  db = drizzle(pool, { schema });
} else {
  console.warn("DATABASE_URL not set — running with in-memory fallback storage");
}
