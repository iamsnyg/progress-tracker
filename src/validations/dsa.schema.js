import { z } from "zod";

export const createDSASchema = z.object({
  title: z.string({ required_error: "Problem title is required" }).min(2, "Title must be at least 2 characters"),
  link: z.string().url("Must be a valid URL"),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  status: z.enum(['To Do', 'Attempted', 'Solved']).optional().default('To Do'),
  topics: z.array(z.string()).optional().default([]),
  notes: z.string().optional(),
});

export const updateDSASchema = createDSASchema.partial();
