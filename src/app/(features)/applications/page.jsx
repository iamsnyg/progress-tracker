import { KanbanBoard } from "@/components/features/KanbanBoard";

export default function ApplicationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white gradient-primary inline-block">Job Applications</h2>
          <p className="text-sm text-slate-400 mt-1">Track your job hunt progress with a drag-and-drop Kanban board.</p>
        </div>
      </div>
      
      <KanbanBoard />
    </div>
  );
}
