import { SystemDesignTracker } from "@/components/features/SystemDesignTracker";

export default function SystemDesignPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white gradient-primary inline-block">System Design</h2>
          <p className="text-sm text-slate-400 mt-1">Track your System Design notes and topics.</p>
        </div>
      </div>
      
      <SystemDesignTracker />
    </div>
  );
}
