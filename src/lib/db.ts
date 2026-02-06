import { drizzle } from "drizzle-orm/postgres-js";
import { authRelations } from "@/storage/schema/auth-schema";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const isLocalDatabase = /(^|@)(localhost|127\.0\.0\.1|\[::1\])(:|\/|$)/.test(connectionString);

export const db = drizzle({
  connection: {
    url: connectionString,
    ssl: isLocalDatabase ? false : "require",
  },
  relations: authRelations,
});
