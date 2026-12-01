import { z } from "zod";

export const signupZodSchema = z.object({
  name: z
    .string({ error: "Name is required and must be a string" })
    .trim()
    .min(2, { error: "Name must be at least 2 characters long" })
    .max(100, { error: "Name cannot exceed 50 characters" }),

  email: z
    .string({ error: "Email is required and must be a string" })
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: "Please provide a valid email address" })),

  password: z
    .string({ error: "Password is required and must be a string" })
    .min(8, { error: "Password must be at least 8 characters long" })
    .max(64, { error: "Password cannot exceed 64 characters" })
    .regex(/[A-Z]/, { error: "Password must contain at least one uppercase letter" })
    .regex(/[a-z]/, { error: "Password must contain at least one lowercase letter" })
    .regex(/[0-9]/, { error: "Password must contain at least one number" }),

  role: z
    .enum(["attendee", "organizer"], {
      error: "Role must be either 'attendee' or 'organizer'",
    })
    .default("attendee"),
});

export const loginZodSchema = z.object({
  email: z
    .string({ error: "Email is required and must be a string" })
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: "Please provide a valid email address" })),

  password: z
    .string({ error: "Password is required and must be a string" })
    .min(1, { error: "Password cannot be empty" }),
});

