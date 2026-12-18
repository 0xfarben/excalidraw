import { z } from "zod";

const emailSchema = z.string().trim().toLowerCase().pipe(z.email());

export const UserSignUpSchema = z.object({
    name: z.string().min(3).max(15),
    email: emailSchema,
    photo: z.string().optional(),
    password: z.string().min(6).max(25),
    confirmPassword: z.string().min(6).max(25),
}).refine(
    (data) => data.password === data.confirmPassword,
    {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    }
);

export const UserSignInSchema = z.object({
    email: emailSchema,
    password: z.string().min(4).max(25)
});

export const CreateRoomSchema = z.object({
    slug: z.string()
});
