import { WeeklyReviewTracker } from "@/components/features/WeeklyReviewTracker";

export default function ReviewPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white gradient-primary inline-block">Weekly Review</h2>
          <p className="text-sm text-slate-400 mt-1">Reflect on your progress and log failures to learn from.</p>
        </div>
      </div>
      
      <WeeklyReviewTracker />
    </div>
  );
}
