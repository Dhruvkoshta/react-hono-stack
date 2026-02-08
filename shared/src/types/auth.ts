import { z } from "zod";

export const usernameSchema = z
	.string()
	.min(3)
	.max(30)
	.regex(/^[a-zA-Z0-9_.-]+$/);

export const signUpSchema = z.object({
	name: z.string().min(2),
	email: z.string().email(),
	password: z.string().min(8).max(128),
	username: usernameSchema.optional(),
});

export const signInSchema = z.object({
	identifier: z.string().min(3),
	password: z.string().min(8).max(128),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
