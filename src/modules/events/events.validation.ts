import { z } from "zod";

export const createEventZodSchema = z.object({
  title: z
    .string({ error: "Title is required and must be a string" })
    .trim()
    .min(1, { error: "Title cannot be empty" })
    .max(100, { error: "Title cannot exceed 100 characters" }),

  description: z
    .string({ error: "Description is required and must be a string" })
    .trim()
    .min(1, { error: "Description cannot be empty" }),

  category: z
    .string({ error: "Category is required and must be a string" })
    .trim()
    .min(1, { error: "Category cannot be empty" }),

  date: z.coerce
    .date({ error: "Date is required and must be a valid date-time" })
    .refine((d) => d.getTime() > Date.now(), {
      error: "Event date must be in the future",
    }),

  location: z
    .string({ error: "Location is required and must be a string" })
    .trim()
    .min(1, { error: "Location cannot be empty" }),

  total_seats: z
    .number({ error: "Total seats is required and must be a number" })
    .int({ error: "Total seats must be a whole number" })
    .positive({ error: "Total seats must be greater than 0" }),

  price: z
    .number({ error: "Price is required and must be a number" })
    .nonnegative({ error: "Price must be 0 or greater" })
    .refine((v) => /^\d+(\.\d{1,2})?$/.test(v.toString()), {
      error: "Price can have at most 2 decimal places",
    }),
});

export const updateEventZodSchema = z.object({
  title: z
    .string({ error: "Title is required and must be a string" })
    .trim()
    .min(1, { error: "Title cannot be empty" })
    .max(100, { error: "Title cannot exceed 100 characters" })
    .optional(),

  description: z
    .string({ error: "Description is required and must be a string" })
    .trim()
    .min(1, { error: "Description cannot be empty" })
    .optional(),

  category: z
    .string({ error: "Category is required and must be a string" })
    .trim()
    .min(1, { error: "Category cannot be empty" })
    .optional(),

  date: z.coerce
    .date({ error: "Date is required and must be a valid date-time" })
    .refine((d) => d.getTime() > Date.now(), {
      error: "Event date must be in the future",
    })
    .optional(),

  location: z
    .string({ error: "Location is required and must be a string" })
    .trim()
    .min(1, { error: "Location cannot be empty" })
    .optional(),

  total_seats: z
    .number({ error: "Total seats is required and must be a number" })
    .int({ error: "Total seats must be a whole number" })
    .positive({ error: "Total seats must be greater than 0" })
    .optional(),

  price: z
    .number({ error: "Price is required and must be a number" })
    .nonnegative({ error: "Price must be 0 or greater" })
    .refine((v) => /^\d+(\.\d{1,2})?$/.test(v.toString()), {
      error: "Price can have at most 2 decimal places",
    })
    .optional(),
});
