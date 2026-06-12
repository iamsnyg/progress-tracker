import { DSATracker } from "@/components/features/DSATracker";

export default function DSATrackerPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white gradient-primary inline-block">DSA Tracker</h2>
          <p className="text-sm text-slate-400 mt-1">Track your Data Structures and Algorithms progress.</p>
        </div>
      </div>
      
      <DSATracker />
    </div>
  );
}
