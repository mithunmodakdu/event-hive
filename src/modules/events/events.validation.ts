import { z } from "zod";

export const createEventZodSchema = z.object({
  title: z.string().min(1, "Title is required").max(255),

  description: z.string().min(1, "Description is required"),

  category: z.string().min(1).max(100),

  date: z.coerce.date(),

  location: z.string().min(1, "Location is required"),

  total_seats: z.number().int().positive(),

  price: z.number().min(0),

});

