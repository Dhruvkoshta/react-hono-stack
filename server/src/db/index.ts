import { env } from "@server/lib/env";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

const client = postgres(env.DATABASE_URL, {
	max: 10, // Maximum pool size
	idle_timeout: 20, // Close idle connections after 20 seconds
	connect_timeout: 10, // Connection timeout in seconds
	max_lifetime: 60 * 30, // Maximum connection lifetime in seconds (30 minutes)
	ssl: process.env["NODE_ENV"] === "production" ? "require" : undefined,
	// Prepare statements for better performance
	prepare: true,
});

export const db = drizzle(client, { schema });
export type Database = typeof db;
