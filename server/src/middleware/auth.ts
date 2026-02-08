import { auth } from "@server/lib/auth";
import type { AppContext } from "@server/lib/context";
import { createMiddleware } from "hono/factory";
import { HTTPException } from "hono/http-exception";

// Simple in-memory cache for session validation
// In production, consider using Redis or similar
const sessionCache = new Map<
	string,
	{ session: any; user: any; expiresAt: number }
>();

const CACHE_TTL = 1000 * 60 * 2; // 2 minutes

export const authMiddleware = createMiddleware<AppContext>(async (c, next) => {
	// Extract session token from cookie
	const cookieHeader = c.req.header("cookie");
	const sessionToken = cookieHeader
		?.split(";")
		.find((c) => c.trim().startsWith("better-auth.session_token="))
		?.split("=")[1];

	// Check cache first
	if (sessionToken) {
		const cached = sessionCache.get(sessionToken);
		if (cached && cached.expiresAt > Date.now()) {
			c.set("user", cached.user);
			c.set("session", cached.session);
			await next();
			return;
		}
		// Clean up expired cache entry
		if (cached) {
			sessionCache.delete(sessionToken);
		}
	}

	// Fetch from Better Auth if not in cache
	const session = await auth.api.getSession({
		headers: c.req.raw.headers,
	});

	if (!session) {
		c.set("user", null);
		c.set("session", null);
		await next();
		return;
	}

	// Store in cache
	if (sessionToken) {
		sessionCache.set(sessionToken, {
			session: session.session,
			user: session.user,
			expiresAt: Date.now() + CACHE_TTL,
		});
	}

	c.set("user", session.user);
	c.set("session", session.session);
	await next();
});

export const requireAuth = createMiddleware<AppContext>(async (c, next) => {
	const user = c.get("user");
	if (!user) {
		throw new HTTPException(401, { message: "Unauthorized" });
	}
	await next();
});

// Cleanup expired cache entries every 5 minutes
setInterval(
	() => {
		const now = Date.now();
		for (const [key, value] of sessionCache.entries()) {
			if (value.expiresAt <= now) {
				sessionCache.delete(key);
			}
		}
	},
	1000 * 60 * 5,
);
