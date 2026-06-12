"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Save, Calendar, Check, X, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function WeeklyReviewTracker() {
  const queryClient = useQueryClient();
  const [selectedReview, setSelectedReview] = useState(null);
  
  const [formData, setFormData] = useState({
    weekStartDate: new Date().toISOString().split('T')[0],
    wins: "",
    failures: "",
    learnings: "",
    nextWeekGoals: "",
    rating: 3,
  });

  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ["weeklyreviews"],
    queryFn: async () => {
      const res = await fetch("/api/weeklyreviews");
      if (!res.ok) throw new Error("Failed to fetch reviews");
      const json = await res.json();
      return json.data || [];
    },
  });

  useEffect(() => {
    if (selectedReview) {
      setFormData({
        weekStartDate: selectedReview.weekStartDate ? new Date(selectedReview.weekStartDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        wins: selectedReview.wins ? selectedReview.wins.join("\n") : "",
        failures: selectedReview.failures ? selectedReview.failures.join("\n") : "",
        learnings: selectedReview.learnings ? selectedReview.learnings.join("\n") : "",
        nextWeekGoals: selectedReview.nextWeekGoals ? selectedReview.nextWeekGoals.join("\n") : "",
        rating: selectedReview.rating || 3,
      });
    } else {
      setFormData({
        weekStartDate: new Date().toISOString().split('T')[0],
        wins: "",
        failures: "",
        learnings: "",
        nextWeekGoals: "",
        rating: 3,
      });
    }
  }, [selectedReview]);

  const saveMutation = useMutation({
    mutationFn: async (data) => {
      const payload = {
        ...data,
        wins: data.wins.split("\n").filter(i => i.trim()),
        failures: data.failures.split("\n").filter(i => i.trim()),
        learnings: data.learnings.split("\n").filter(i => i.trim()),
        nextWeekGoals: data.nextWeekGoals.split("\n").filter(i => i.trim()),
      };
      
      const url = selectedReview ? `/api/weeklyreviews/${selectedReview._id}` : `/api/weeklyreviews`;
      const method = selectedReview ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to save review");
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["weeklyreviews"] });
      if (!selectedReview && data?.data) {
        setSelectedReview(data.data);
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`/api/weeklyreviews/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete review");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["weeklyreviews"] });
      setSelectedReview(null);
    },
  });

  const handleCreateNew = () => {
    setSelectedReview(null);
  };

  const handleSave = () => {
    saveMutation.mutate(formData);
  };

  const handleDelete = () => {
    if (selectedReview && window.confirm("Are you sure you want to delete this weekly review?")) {
      deleteMutation.mutate(selectedReview._id);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
      {/* Sidebar: List of Reviews */}
      <div className="glass-card flex flex-col overflow-hidden col-span-1 border-r border-[#1E293B]">
        <div className="p-4 border-b border-[#1E293B]">
          <button 
            onClick={handleCreateNew}
            className="w-full flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>New Weekly Review</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {isLoading ? (
            <div className="text-slate-500 text-sm text-center py-4">Loading...</div>
          ) : reviews.length === 0 ? (
            <div className="text-slate-500 text-sm text-center py-4">No reviews found. Start reviewing!</div>
          ) : (
            reviews.map(review => {
              const isSelected = selectedReview?._id === review._id;
              const dateStr = new Date(review.weekStartDate).toLocaleDateString(undefined, {
                year: 'numeric', month: 'short', day: 'numeric'
              });
              
              return (
                <button
                  key={review._id}
                  onClick={() => setSelectedReview(review)}
                  className={cn(
                    "w-full text-left p-3 rounded-lg flex items-start space-x-3 transition-colors group",
                    isSelected 
                      ? "bg-[#1E293B] border border-indigo-500/30" 
                      : "hover:bg-[#1E293B]/50 border border-transparent"
                  )}
                >
                  <div className={cn("p-2 rounded-md mt-0.5 flex-shrink-0", isSelected ? "bg-indigo-500/20 text-indigo-400" : "bg-[#0B0F19] text-slate-400 group-hover:text-slate-300")}>
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={cn("text-sm font-medium truncate", isSelected ? "text-white" : "text-slate-300")}>
                      Week of {dateStr}
                    </h4>
                    <div className="flex items-center mt-1 space-x-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={cn("w-3 h-3", i < review.rating ? "text-amber-400 fill-amber-400" : "text-slate-600")} />
                      ))}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Editor Pane */}
      <div className="glass-card col-span-1 lg:col-span-2 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-[#1E293B] flex items-center justify-between bg-[#1E293B]/30">
          <div className="flex items-center space-x-4">
            <input
              type="date"
              value={formData.weekStartDate}
              onChange={(e) => setFormData({ ...formData, weekStartDate: e.target.value })}
              className="bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
            />
            <div className="flex items-center space-x-1 border border-[#1E293B] rounded-lg px-3 py-1.5 bg-[#0B0F19]">
              <span className="text-sm text-slate-400 mr-2">Rating:</span>
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => setFormData({ ...formData, rating: star })}
                  className="focus:outline-none transition-colors hover:scale-110"
                >
                  <Star className={cn("w-4 h-4", star <= formData.rating ? "text-amber-400 fill-amber-400" : "text-slate-600")} />
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {selectedReview && (
              <button 
                onClick={handleDelete}
                disabled={deleteMutation.isPending}
                className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-400/10 rounded-lg transition-colors"
                title="Delete Review"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button 
              onClick={handleSave}
              disabled={saveMutation.isPending}
              className="flex items-center space-x-2 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 border border-indigo-500/30 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              <span>{saveMutation.isPending ? "Saving..." : "Save"}</span>
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col p-6 space-y-6 overflow-y-auto custom-scrollbar">
          
          <div>
            <label className="block text-sm font-medium text-emerald-400 mb-2">🏆 Wins (one per line)</label>
            <textarea
              placeholder="What went well this week?"
              value={formData.wins}
              onChange={(e) => setFormData({ ...formData, wins: e.target.value })}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 resize-none min-h-[100px]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-rose-400 mb-2">📉 Failures (one per line)</label>
            <textarea
              placeholder="What didn't go as planned?"
              value={formData.failures}
              onChange={(e) => setFormData({ ...formData, failures: e.target.value })}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 resize-none min-h-[100px]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-amber-400 mb-2">💡 Learnings (one per line)</label>
            <textarea
              placeholder="What did you learn from your wins and failures?"
              value={formData.learnings}
              onChange={(e) => setFormData({ ...formData, learnings: e.target.value })}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 resize-none min-h-[100px]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-cyan-400 mb-2">🎯 Next Week's Goals (one per line)</label>
            <textarea
              placeholder="What are the key objectives for next week?"
              value={formData.nextWeekGoals}
              onChange={(e) => setFormData({ ...formData, nextWeekGoals: e.target.value })}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 resize-none min-h-[100px]"
            />
          </div>

        </div>
      </div>
    </div>
  );
}
