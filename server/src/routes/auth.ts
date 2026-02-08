import type { AppContext } from "@server/lib/context";
import { Hono } from "hono";

export const authRouter = new Hono<AppContext>().get("/me", (c) => {
	const user = c.get("user");
	if (!user) {
		return c.json({ user: null }, 200);
	}

	// Cache authenticated user data for 5 minutes
	c.header("Cache-Control", "private, max-age=300");

	return c.json({ user }, 200);
});
