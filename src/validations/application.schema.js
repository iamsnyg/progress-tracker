import { z } from "zod";

export const createApplicationSchema = z.object({
  company: z.string({ required_error: "Company name is required" }).min(2, "Company name must be at least 2 characters"),
  role: z.string({ required_error: "Role title is required" }).min(2, "Role title must be at least 2 characters"),
  status: z.enum(['Bookmarked', 'Applied', 'Interviewing', 'Offer', 'Rejected']).optional().default('Bookmarked'),
  link: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  notes: z.string().optional(),
  dateApplied: z.string().datetime().optional().or(z.date().optional()),
});

export const updateApplicationSchema = createApplicationSchema.partial();
