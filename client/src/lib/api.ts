import { hc } from "hono/client";

const serverUrl = import.meta.env.VITE_SERVER_URL ?? "http://localhost:3000";

export const apiClient = hc(serverUrl, {
	init: {
		credentials: "include",
	},
}).api;
