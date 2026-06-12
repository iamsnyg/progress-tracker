import { DeepWorkTimer } from "@/components/features/DeepWorkTracker";

export default function DeepWorkPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white gradient-primary inline-block">Deep Work Tracker</h2>
          <p className="text-sm text-slate-400 mt-1">Track focus sessions, timer, and distraction levels.</p>
        </div>
      </div>
      
      <DeepWorkTimer />
    </div>
  );
}
