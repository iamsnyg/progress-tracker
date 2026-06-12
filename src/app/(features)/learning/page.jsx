import { LearningTracker } from "@/components/features/LearningTracker";

export default function LearningPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white gradient-primary inline-block">Learning Tracker</h2>
          <p className="text-sm text-slate-400 mt-1">Track blogs, research, and learning topics.</p>
        </div>
      </div>
      
      <LearningTracker />
    </div>
  );
}
