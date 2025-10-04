import * as z from "zod";

// Schemas

export const UserCreateSchema = z.object({
    name: z.string().min(3),
    email: z.email(),
    password: z.string().min(6),
});

export const UserResponseSchema = z.object({
    id: z.uuid(),
    name: z.string(),
    email: z.string(),
});

// Type exports
export type UserCreate = z.infer<typeof UserCreateSchema>;
export type UserResponse = z.infer<typeof UserResponseSchema>;
