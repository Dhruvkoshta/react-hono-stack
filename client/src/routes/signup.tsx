import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export const Route = createFileRoute("/signup")({
	component: SignupPage,
});

function SignupPage() {
	const navigate = useNavigate();

	const handleSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);
		const name = String(formData.get("name") ?? "");
		const email = String(formData.get("email") ?? "");
		const username = String(formData.get("username") ?? "");
		const password = String(formData.get("password") ?? "");

		const { data, error } = await authClient.signUp.email({
			name,
			email,
			username: username || undefined,
			password,
		});

		if (error) {
			toast.error(error.message);
			return;
		}

		if (data) {
			toast.success("Account created successfully!");
			navigate({ to: "/dashboard" });
		}
	};

	return (
		<div className="min-h-screen bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-slate-50 via-white to-slate-200">
			<div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-6 py-16">
				<div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-2xl shadow-slate-200/60 backdrop-blur">
					<div className="flex flex-col gap-3">
						<p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
							Create Account
						</p>
						<h1 className="text-3xl font-black text-slate-900">
							Start your stack
						</h1>
						<p className="text-sm text-slate-500">
							Use email + password or add a username for quick login.
						</p>
					</div>

					<form
						className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-5"
						onSubmit={handleSignUp}
					>
						<label className="text-xs font-semibold text-slate-500">
							Name
							<input
								name="name"
								placeholder="Jane Doe"
								className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
								required
								type="text"
							/>
						</label>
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
							Username (optional)
							<input
								name="username"
								placeholder="starter-handle"
								className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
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
						<Button type="submit">Create account</Button>
					</form>

					<p className="mt-6 text-sm text-slate-500">
						Already have an account?{" "}
						<a className="font-semibold text-slate-900" href="/login">
							Sign in
						</a>
					</p>
				</div>
			</div>
		</div>
	);
}
