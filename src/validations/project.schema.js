import { z } from "zod";

export const createProjectSchema = z.object({
  title: z.string({ required_error: "Title is required" }).min(2, "Title must be at least 2 characters"),
  description: z.string({ required_error: "Description is required" }).min(5, "Description must be at least 5 characters"),
  status: z.enum(['Planning', 'In Progress', 'Completed', 'Deployed']).default('Planning'),
  techStack: z.array(z.string()).optional().default([]),
  githubUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  liveUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

export const updateProjectSchema = createProjectSchema.partial();
