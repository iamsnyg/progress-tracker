"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Flame, Trophy, Target, TrendingUp, CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";

// Mock goals for the Goals/Rules engine
const dailyGoals = [
  { id: 1, title: "Solve 2 DSA problems", category: "DSA", completed: true, color: "text-emerald-400" },
  { id: 2, title: "Apply to 3 jobs", category: "Applications", completed: false, color: "text-blue-400" },
  { id: 3, title: "1 hr Deep Work", category: "Deep Work", completed: false, color: "text-pink-400" },
];

export function RightPanel() {
  const { data: session } = useSession();
  
  const { data: statsData } = useQuery({
    queryKey: ["userStats", session?.user?.id],
    queryFn: async () => {
      const res = await fetch("/api/stats");
      if (!res.ok) throw new Error("Failed to fetch stats");
      const json = await res.json();
      return json.data;
    },
    enabled: true, // Fetch even if not authenticated (defaults to 'default_user')
  });

  // Gamification Calc
  const currentXP = statsData?.xp || 0;
  const currentLevel = statsData?.level || 1;
  const currentStreak = statsData?.currentStreak || 0;
  const badgesCount = statsData?.badges?.length || 0;
  
  const xpForNextLevel = currentLevel * 1000;
  const progressPercent = Math.min(Math.round(((currentXP % 1000) / 1000) * 100), 100);

  return (
    <aside className="w-80 border-l border-[#1E293B] bg-[#0B0F19] hidden xl:flex flex-col h-screen sticky top-0 overflow-y-auto">
      <div className="p-6 space-y-8">
        
        {/* Profile & XP Section */}
        <div className="glass-card p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full blur-3xl opacity-20 bg-gradient-to-br from-blue-500 to-purple-500 group-hover:opacity-40 transition-opacity" />
          
          <div className="relative w-24 h-24 mb-4">
            {/* SVG Progress Ring */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50" cy="50" r="45"
                fill="none"
                stroke="#1E293B"
                strokeWidth="8"
              />
              <circle
                cx="50" cy="50" r="45"
                fill="none"
                stroke="url(#xpGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${progressPercent * 2.82} 282`} // 2 * PI * R
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="xpGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-2xl font-bold text-white">{currentLevel}</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Lvl</span>
            </div>
          </div>
          
          <h3 className="font-semibold text-white text-lg">{session?.user?.name || "Progrex Master"}</h3>
          <p className="text-xs text-slate-400 mt-1">
            {currentXP % 1000} / 1000 XP to Level {currentLevel + 1}
          </p>
          
          <div className="w-full flex items-center justify-between mt-6 px-2">
            <div className="flex flex-col items-center">
              <div className="flex items-center text-amber-500 mb-1">
                <Flame className="w-4 h-4 mr-1" />
                <span className="font-bold">{currentStreak}</span>
              </div>
              <span className="text-[10px] text-slate-400">Day Streak</span>
            </div>
            <div className="h-6 w-px bg-[#1E293B]"></div>
            <div className="flex flex-col items-center">
              <div className="flex items-center text-purple-400 mb-1">
                <Trophy className="w-4 h-4 mr-1" />
                <span className="font-bold">{badgesCount}</span>
              </div>
              <span className="text-[10px] text-slate-400">Badges</span>
            </div>
          </div>
        </div>

        {/* Goals / Rules Engine */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-bold text-white flex items-center uppercase tracking-wider">
              <Target className="w-4 h-4 mr-2 text-rose-400" />
              Daily Goals
            </h4>
            <span className="text-xs font-medium text-slate-500">1/3</span>
          </div>
          <div className="space-y-3">
            {dailyGoals.map((goal) => (
              <div key={goal.id} className="glass-card p-3 flex items-center justify-between group cursor-pointer hover:bg-[#1E293B]/50 transition-colors">
                <div className="flex items-center space-x-3">
                  {goal.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-600 group-hover:text-slate-400 transition-colors" />
                  )}
                  <span className={cn("text-sm font-medium", goal.completed ? "text-slate-400 line-through" : "text-slate-200")}>
                    {goal.title}
                  </span>
                </div>
                <div className={cn("w-1.5 h-1.5 rounded-full", goal.color)} />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Analytics */}
        <div>
          <div className="flex items-center mb-4">
            <h4 className="text-sm font-bold text-white flex items-center uppercase tracking-wider">
              <TrendingUp className="w-4 h-4 mr-2 text-blue-400" />
              Conversion Insight
            </h4>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-end justify-between mb-2">
              <span className="text-sm text-slate-400">Apps to Interviews</span>
              <span className="text-xl font-bold text-white">10.5%</span>
            </div>
            <div className="w-full bg-[#1E293B] rounded-full h-1.5 mb-2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-1.5 rounded-full" style={{ width: '10.5%' }}></div>
            </div>
            <p className="text-[10px] text-slate-500">Industry avg: 5%. You're doing great!</p>
          </div>
        </div>

      </div>
    </aside>
  );
}
