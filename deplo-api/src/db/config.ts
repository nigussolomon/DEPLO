import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";

console.log("Database URL:", process.env.DATABASE_URL);

export const db = drizzle({
  connection: {
    connectionString: process.env.DATABASE_URL,
    ssl: true,
  },
});
