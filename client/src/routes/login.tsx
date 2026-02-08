import { createFileRoute, useNavigate } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export const Route = createFileRoute("/login")({
	component: LoginPage,
});

function LoginPage() {
	const navigate = useNavigate();

	const handleSocialSignIn = async (provider: "google" | "github") => {
		const { error } = await authClient.signIn.social({
			provider,
			callbackURL: "/dashboard",
			newUserCallbackURL: "/dashboard",
		});

		if (error) {
			toast.error(error.message);
		}
	};

	const handleEmailSignIn = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);
		const email = String(formData.get("email") ?? "");
		const password = String(formData.get("password") ?? "");

		const { data, error } = await authClient.signIn.email({
			email,
			password,
		});

		if (error) {
			toast.error(error.message);
			return;
		}

		if (data) {
			toast.success("Signed in successfully!");
			navigate({ to: "/dashboard" });
		}
	};

	const handleUsernameSignIn = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);
		const username = String(formData.get("username") ?? "");
		const password = String(formData.get("password") ?? "");

		const { data, error } = await authClient.signIn.username({
			username,
			password,
		});

		if (error) {
			toast.error(error.message);
			return;
		}

		if (data) {
			toast.success("Signed in successfully!");
			navigate({ to: "/dashboard" });
		}
	};

	return (
		<div className="min-h-screen bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-slate-50 via-white to-slate-200">
			<div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-6 py-16">
				<div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-2xl shadow-slate-200/60 backdrop-blur">
					<div className="flex flex-col gap-3">
						<p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
							Starter Access
						</p>
						<h1 className="text-3xl font-black text-slate-900">Welcome back</h1>
						<p className="text-sm text-slate-500">
							Sign in with email, username, or a social account.
						</p>
					</div>

					<div className="mt-6 grid gap-3 md:grid-cols-2">
						<Button
							variant="secondary"
							onClick={() => handleSocialSignIn("google")}
						>
							Continue with Google
						</Button>
						<Button
							variant="secondary"
							onClick={() => handleSocialSignIn("github")}
						>
							Continue with GitHub
						</Button>
					</div>

					<div className="mt-8 grid gap-6 md:grid-cols-2">
						<form
							className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-5"
							onSubmit={handleEmailSignIn}
						>
							<p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
								Email
							</p>
							<label className="text-xs font-semibold text-slate-500">
								Email
								<input
									name="email"
									placeholder="you@example.com"
									className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
									required
									type="email"
								/>
							</label>
							<label className="text-xs font-semibold text-slate-500">
								Password
								<input
									name="password"
									placeholder="••••••••"
									className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
									required
									type="password"
								/>
							</label>
							<Button type="submit">Sign in with email</Button>
						</form>

						<form
							className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-5"
							onSubmit={handleUsernameSignIn}
						>
							<p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
								Username
							</p>
							<label className="text-xs font-semibold text-slate-500">
								Username
								<input
									name="username"
									placeholder="your-handle"
									className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
									required
									type="text"
								/>
							</label>
							<label className="text-xs font-semibold text-slate-500">
								Password
								<input
									name="password"
									placeholder="••••••••"
									className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
									required
									type="password"
								/>
							</label>
							<Button type="submit">Sign in with username</Button>
						</form>
					</div>

					<p className="mt-6 text-sm text-slate-500">
						New here?{" "}
						<a className="font-semibold text-slate-900" href="/signup">
							Create an account
						</a>
					</p>
				</div>
			</div>
		</div>
	);
}
