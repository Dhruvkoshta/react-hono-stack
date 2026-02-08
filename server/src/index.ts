import { auth } from "@server/lib/auth";
import type { AppContext } from "@server/lib/context";
import { env } from "@server/lib/env";
import { authMiddleware } from "@server/middleware/auth";
import { authRouter } from "@server/routes/auth";
import type { ErrorResponse } from "@shared/types";
import { Hono } from "hono";
import { serveStatic } from "hono/bun";
import { cors } from "hono/cors";
import { HTTPException } from "hono/http-exception";
import { logger } from "hono/logger";

const app = new Hono<AppContext>();

// Enable request logging in development
if (process.env["NODE_ENV"] !== "production") {
	app.use("*", logger());
}

app.use(
	"*",
	cors({
		origin: env.CLIENT_URL,
		credentials: true,
	}),
);

app.use("*", authMiddleware);

app.on(["GET", "POST"], "/api/auth/*", (c) => auth.handler(c.req.raw));

const routes = app.basePath("/api").route("/auth", authRouter);

// Simple hello endpoint for testing
app.get("/hello", (c) => {
	return c.json({
		message: "Hello from bhvr-stack API!",
		success: true,
	});
});

app.onError((err, c) => {
	if (err instanceof HTTPException) {
		return c.json<ErrorResponse>(
			{
				success: false,
				error: err.message,
			},
			err.status,
		);
	}

	return c.json<ErrorResponse>(
		{
			success: false,
			error:
				process.env["NODE_ENV"] === "production"
					? "Internal Server Error"
					: err instanceof Error
						? err.message
						: "Unknown error",
		},
		500,
	);
});

app.get("*", serveStatic({ root: "./client/dist" }));
app.get("*", serveStatic({ path: "./client/dist/index.html" }));

export type ApiRoutes = typeof routes;
export default app;
