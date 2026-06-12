import { ProjectsTracker } from "@/components/features/ProjectsTracker";

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white gradient-primary inline-block">Projects Tracker</h2>
          <p className="text-sm text-slate-400 mt-1">Manage and track your active development projects.</p>
        </div>
      </div>
      
      <ProjectsTracker />
    </div>
  );
}
