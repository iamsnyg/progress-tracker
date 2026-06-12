import { z } from "zod";

export const createWeeklyReviewSchema = z.object({
  weekStartDate: z.string().datetime().optional().or(z.date().optional()),
  wins: z.array(z.string()).optional().default([]),
  failures: z.array(z.string()).optional().default([]),
  learnings: z.array(z.string()).optional().default([]),
  nextWeekGoals: z.array(z.string()).optional().default([]),
  rating: z.number().min(1).max(5).default(3),
});

export const updateWeeklyReviewSchema = createWeeklyReviewSchema.partial();
