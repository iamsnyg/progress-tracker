import { z } from "zod";

export const createSystemDesignSchema = z.object({
  title: z.string({ required_error: "Title is required" }).min(2, "Title must be at least 2 characters"),
  content: z.string({ required_error: "Content is required" }).min(1, "Content cannot be empty"),
  complexity: z.enum(['Beginner', 'Intermediate', 'Advanced']).default('Intermediate'),
  status: z.enum(['To Learn', 'Learning', 'Mastered']).default('To Learn'),
});

export const updateSystemDesignSchema = createSystemDesignSchema.partial();
