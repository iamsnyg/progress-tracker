"use client";

import { cn } from "@/lib/utils";

export function StatsCard({ title, value, subtitle, icon, color, trend }) {
  return (
    <div className="glass-card p-6 flex flex-col relative overflow-hidden group">
      <div className={cn("absolute -right-6 -top-6 w-24 h-24 rounded-full blur-2xl opacity-20 transition-opacity group-hover:opacity-40", color.bg)} />
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div>
          <p className="text-sm font-medium text-slate-400 mb-1">{title}</p>
          <h3 className="text-3xl font-bold tracking-tight text-white">{value}</h3>
        </div>
        <div className={cn("p-3 rounded-xl bg-[#1E293B]/50", color.text)}>
          {icon}
        </div>
      </div>
      
      <div className="flex items-center space-x-2 text-sm relative z-10">
        <span className={cn("font-medium", trend >= 0 ? "text-emerald-400" : "text-rose-400")}>
          {trend >= 0 ? "+" : ""}{trend}%
        </span>
        <span className="text-slate-500">{subtitle}</span>
      </div>
    </div>
  );
}
