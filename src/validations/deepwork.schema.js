import { z } from "zod";

export const createDeepWorkSchema = z.object({
  focusTopic: z.string({ required_error: "Focus topic is required" }).min(2, "Topic must be at least 2 characters"),
  durationMinutes: z.number().min(1, "Duration must be at least 1 minute"),
  distractions: z.number().min(0).default(0),
  intensity: z.number().min(1).max(5).default(3),
  completedAt: z.string().datetime().optional().or(z.date().optional()),
});

export const updateDeepWorkSchema = createDeepWorkSchema.partial();
