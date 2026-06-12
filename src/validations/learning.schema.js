import { z } from "zod";

export const createLearningNoteSchema = z.object({
  title: z.string({ required_error: "Title is required" }).min(2, "Title must be at least 2 characters"),
  content: z.string({ required_error: "Content is required" }).min(1, "Content cannot be empty"),
  category: z.enum(['Article', 'Video', 'Book', 'Research', 'Other']).default('Article'),
  tags: z.array(z.string()).optional().default([]),
});

export const updateLearningNoteSchema = createLearningNoteSchema.partial();
