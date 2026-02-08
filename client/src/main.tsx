import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "sonner";
import "./index.css";

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			// Stale time: how long before data is considered stale (5 minutes)
			staleTime: 1000 * 60 * 5,
			// Cache time: how long to keep unused data in cache (10 minutes)
			gcTime: 1000 * 60 * 10,
			// Retry failed requests
			retry: 1,
			// Refetch on window focus for auth-related queries
			refetchOnWindowFocus: true,
			// Don't refetch on mount if data is fresh
			refetchOnMount: false,
		},
		mutations: {
			// Retry failed mutations once
			retry: 1,
		},
	},
});

// Import the generated route tree
import { routeTree } from "./routeTree.gen";

// Create a new router instance
const router = createRouter({
	routeTree,
	context: { queryClient },
	defaultPreload: "intent",
});

// Register the router instance for type safety
declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}

const rootElement = document.getElementById("root");

if (!rootElement) {
	throw new Error(
		"Root element not found. Check if it's in your index.html or if the id is correct.",
	);
}

// Render the app
const root = ReactDOM.createRoot(rootElement);
root.render(
	<StrictMode>
		<QueryClientProvider client={queryClient}>
			<RouterProvider router={router} />
			<ReactQueryDevtools initialIsOpen={false} />
			<Toaster richColors position="top-right" />
		</QueryClientProvider>
	</StrictMode>,
);
