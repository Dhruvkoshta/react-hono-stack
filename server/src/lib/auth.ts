import { db } from "@server/db";
import {
	accountTable,
	sessionTable,
	userTable,
	verificationTable,
} from "@server/db/schema";
import { env } from "@server/lib/env";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { username } from "better-auth/plugins";

export const auth = betterAuth({
	appName: "bhvr",
	baseURL: env.BETTER_AUTH_URL,
	trustedOrigins: [env.CLIENT_URL],
	database: drizzleAdapter(db, {
		provider: "pg",
		schema: {
			user: userTable,
			session: sessionTable,
			account: accountTable,
			verification: verificationTable,
		},
	}),
	emailAndPassword: {
		enabled: true,
	},
	socialProviders: {
		google: {
			clientId: env.GOOGLE_CLIENT_ID ?? "",
			clientSecret: env.GOOGLE_CLIENT_SECRET ?? "",
		},
		github: {
			clientId: env.GITHUB_CLIENT_ID ?? "",
			clientSecret: env.GITHUB_CLIENT_SECRET ?? "",
		},
	},
	plugins: [username()],
});

export type AuthSession = typeof auth.$Infer.Session;
