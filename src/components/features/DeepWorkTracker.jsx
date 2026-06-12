"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Play, Pause, Square, Plus, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function DeepWorkTimer() {
  const queryClient = useQueryClient();
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes default
  const [isActive, setIsActive] = useState(false);
  const [topic, setTopic] = useState("");
  const [intensity, setIntensity] = useState(3);

  const { data: sessions = [], isLoading } = useQuery({
    queryKey: ["deepwork"],
    queryFn: async () => {
      const res = await fetch("/api/deepwork");
      if (!res.ok) throw new Error("Failed to fetch sessions");
      const json = await res.json();
      return json.data || [];
    },
  });

  const saveMutation = useMutation({
    mutationFn: async (data) => {
      const res = await fetch("/api/deepwork", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to save session");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["deepwork"] });
      setTopic("");
      setTimeLeft(25 * 60);
    },
  });

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Automatically complete session when timer hits 0
      if (topic) {
        saveMutation.mutate({
          focusTopic: topic,
          durationMinutes: 25, // currently hardcoded 25
          intensity,
        });
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, topic, intensity, saveMutation]);

  const toggleTimer = () => setIsActive(!isActive);

  const stopTimerAndLog = () => {
    setIsActive(false);
    const duration = Math.round((25 * 60 - timeLeft) / 60);
    if (duration > 0 && topic) {
      saveMutation.mutate({
        focusTopic: topic,
        durationMinutes: duration,
        intensity,
      });
    } else {
      setTimeLeft(25 * 60); // just reset if no topic or too short
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(25 * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="glass-card p-10 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="w-full max-w-sm mb-8 z-10">
            <input 
              type="text" 
              placeholder="What are you focusing on?"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-transparent border-b-2 border-[#1E293B] focus:border-pink-500 text-center text-xl text-white placeholder:text-slate-500 focus:outline-none pb-2 transition-colors"
            />
          </div>

          <div className="text-8xl font-black text-white tracking-tighter tabular-nums mb-10 drop-shadow-[0_0_15px_rgba(236,72,153,0.3)] z-10">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>

          <div className="flex items-center space-x-6 z-10">
            <button 
              onClick={toggleTimer}
              className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg",
                isActive ? "bg-amber-500 hover:bg-amber-400 shadow-amber-500/20" : "bg-pink-600 hover:bg-pink-500 shadow-pink-500/20"
              )}
            >
              {isActive ? <Pause className="w-8 h-8 text-white" /> : <Play className="w-8 h-8 text-white ml-1" />}
            </button>
            <button 
              onClick={stopTimerAndLog}
              className="w-12 h-12 rounded-full bg-[#1E293B] hover:bg-rose-500/20 text-slate-400 hover:text-rose-500 flex items-center justify-center transition-colors border border-slate-700"
              title="Stop and Log Session"
            >
              <Square className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-4">Focus Intensity</h3>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(level => (
              <button
                key={level}
                onClick={() => setIntensity(level)}
                className={cn(
                  "flex-1 py-3 rounded-xl text-sm font-medium transition-all",
                  intensity >= level ? "bg-pink-500/20 text-pink-400 border border-pink-500/50" : "bg-[#1E293B]/50 text-slate-500 border border-transparent hover:bg-[#1E293B]"
                )}
              >
                {level === 1 ? "Low" : level === 5 ? "High" : level}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card p-0 overflow-hidden flex flex-col h-[600px] lg:col-span-1">
        <div className="p-6 border-b border-[#1E293B] bg-[#1E293B]/30">
          <h3 className="font-bold text-white">Recent Sessions</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {isLoading ? (
            <div className="text-slate-500 text-sm text-center py-4">Loading sessions...</div>
          ) : sessions.length === 0 ? (
            <div className="text-slate-500 text-sm text-center py-4">No sessions logged yet.</div>
          ) : (
            sessions.map(session => (
              <div key={session._id} className="p-4 rounded-xl bg-[#1E293B]/50 border border-[#1E293B] flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <h4 className="font-medium text-white text-sm">{session.focusTopic}</h4>
                  <span className="text-xs font-mono text-pink-400 bg-pink-400/10 px-2 py-0.5 rounded-full">
                    {session.durationMinutes}m
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span>{new Date(session.completedAt).toLocaleDateString()}</span>
                  <span>Intensity: {session.intensity}/5</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
