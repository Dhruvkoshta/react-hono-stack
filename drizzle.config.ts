import { defineConfig } from "drizzle-kit";

export default defineConfig({
	dialect: "postgresql",
	schema: "./server/src/db/schema/*",
	out: "./drizzle",
	dbCredentials: {
		url: process.env["DATABASE_URL"] ?? "",
	},
});
