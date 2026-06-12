"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const levelColors = {
  0: "bg-[#1E293B]",           // Empty
  1: "bg-emerald-900/40",      // Low
  2: "bg-emerald-600/60",      // Medium
  3: "bg-emerald-500",         // High
  4: "bg-emerald-400",         // Very High
};

export function Heatmap({ data = [], isLoading, streak = 0 }) {
  if (isLoading || !data || data.length === 0) {
    return <div className="glass-card p-6 min-h-[160px] animate-pulse bg-[#1E293B]/50" />;
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white">Consistency</h3>
        {streak > 0 && (
          <span className="text-xs font-medium px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded-md">{streak} Day Streak! 🔥</span>
        )}
      </div>
      
      <div className="flex gap-1.5 justify-center">
        {data.map((week, i) => (
          <div key={i} className="flex flex-col gap-1.5">
            {week.map((level, j) => (
              <div 
                key={`${i}-${j}`} 
                className={cn(
                  "w-3.5 h-3.5 rounded-[3px] transition-colors hover:ring-2 hover:ring-slate-400", 
                  levelColors[level]
                )}
                title={`Activity Level ${level}`}
              />
            ))}
          </div>
        ))}
      </div>
      
      <div className="mt-4 flex items-center justify-end space-x-2 text-xs text-slate-400">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-[2px] bg-[#1E293B]"></div>
          <div className="w-3 h-3 rounded-[2px] bg-emerald-900/40"></div>
          <div className="w-3 h-3 rounded-[2px] bg-emerald-600/60"></div>
          <div className="w-3 h-3 rounded-[2px] bg-emerald-500"></div>
          <div className="w-3 h-3 rounded-[2px] bg-emerald-400"></div>
        </div>
        <span>More</span>
      </div>
    </div>
  );
}
