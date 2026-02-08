import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";

import { authClient } from "@/lib/auth-client";

export const Route = createFileRoute("/dashboard")({
	beforeLoad: async () => {
		const session = await authClient.getSession();
		if (!session?.data?.user) {
			throw redirect({ to: "/login" });
		}
	},
	component: DashboardPage,
});

function DashboardPage() {
	const navigate = useNavigate();
	const { data: session } = authClient.useSession();
	const user = session?.user;

	const handleSignOut = useCallback(async () => {
		await authClient.signOut();
		navigate({ to: "/" });
	}, [navigate]);

	return (
		<div className="min-h-screen bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-slate-950 via-slate-900 to-slate-800 text-white">
			<div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center px-6 py-16">
				<div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-900/40">
					<p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
						Dashboard
					</p>
					<h1 className="mt-3 text-3xl font-black text-white">
						Welcome, {user?.name ?? "Builder"}
					</h1>
					<p className="mt-2 text-sm text-slate-300">
						Your auth stack is ready for production features.
					</p>

					<div className="mt-6 grid gap-4 md:grid-cols-2">
						<div className="rounded-2xl border border-white/10 bg-white/5 p-5">
							<p className="text-xs uppercase tracking-[0.2em] text-slate-400">
								Account
							</p>
							<p className="mt-3 text-lg font-semibold text-white">
								{user?.email ?? "unknown"}
							</p>
							<p className="mt-2 text-sm text-slate-300">
								Username: {user?.username ?? "not set"}
							</p>
						</div>
						<div className="rounded-2xl border border-white/10 bg-white/5 p-5">
							<p className="text-xs uppercase tracking-[0.2em] text-slate-400">
								Session
							</p>
							<p className="mt-3 text-lg font-semibold text-white">Active</p>
							<p className="mt-2 text-sm text-slate-300">
								Signed in with Better Auth
							</p>
						</div>
					</div>

					<button
						className="mt-8 rounded-xl border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:border-white/40"
						onClick={handleSignOut}
						type="button"
					>
						Sign out
					</button>
				</div>
			</div>
		</div>
	);
}
