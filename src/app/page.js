"use client";

import { Code2, Briefcase, FolderGit2, CalendarCheck } from "lucide-react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { Heatmap } from "@/components/dashboard/Heatmap";
import { useQuery } from "@tanstack/react-query";

export default function DashboardPage() {
  const { data: metrics, isLoading } = useQuery({
    queryKey: ["dashboard-metrics"],
    queryFn: async () => {
      const res = await fetch("/api/dashboard");
      if (!res.ok) throw new Error("Failed to fetch dashboard metrics");
      const json = await res.json();
      return json.data;
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-white">Overview</h2>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="DSA Solved" 
          value={isLoading ? "..." : metrics?.dsa?.solved || 0} 
          subtitle="Total solved problems" 
          icon={<Code2 className="w-5 h-5" />} 
          trend={12} 
          color={{ bg: "bg-emerald-500", text: "text-emerald-500" }} 
        />
        <StatsCard 
          title="Applications" 
          value={isLoading ? "..." : metrics?.applications?.total || 0} 
          subtitle={`${isLoading ? "..." : metrics?.applications?.interviews || 0} interviews scheduled`} 
          icon={<Briefcase className="w-5 h-5" />} 
          trend={5} 
          color={{ bg: "bg-blue-500", text: "text-blue-500" }} 
        />
        <StatsCard 
          title="Active Projects" 
          value={isLoading ? "..." : metrics?.projects?.active || 0} 
          subtitle={`${isLoading ? "..." : metrics?.projects?.deployed || 0} deployed projects`} 
          icon={<FolderGit2 className="w-5 h-5" />} 
          trend={0} 
          color={{ bg: "bg-purple-500", text: "text-purple-500" }} 
        />
        <StatsCard 
          title="Deep Work Hrs" 
          value={isLoading ? "..." : metrics?.deepwork?.hours || 0} 
          subtitle="Total focused time" 
          icon={<CalendarCheck className="w-5 h-5" />} 
          trend={18} 
          color={{ bg: "bg-pink-500", text: "text-pink-500" }} 
        />
      </div>

      {/* Charts & Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ActivityChart data={metrics?.activityData} isLoading={isLoading} />
        <Heatmap data={metrics?.heatmapData} isLoading={isLoading} streak={metrics?.streak} />
      </div>
    </div>
  );
}
