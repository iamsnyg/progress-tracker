"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Search, ExternalLink, MoreHorizontal, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const difficultyColors = {
  Easy: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  Medium: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  Hard: "text-rose-400 bg-rose-400/10 border-rose-400/20",
};

const statusColors = {
  "To Do": "text-slate-400 bg-slate-400/10 border-slate-400/20",
  "Attempted": "text-amber-400 bg-amber-400/10 border-amber-400/20",
  "Solved": "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
};

export function DSATracker() {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState(null);

  const { data: problems = [], isLoading } = useQuery({
    queryKey: ["dsa"],
    queryFn: async () => {
      const res = await fetch("/api/dsa");
      if (!res.ok) throw new Error("Failed to fetch DSA problems");
      const json = await res.json();
      return json.data || [];
    },
  });

  const filteredProblems = problems.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openNewModal = () => {
    setSelectedProblem(null);
    setIsModalOpen(true);
  };

  const openEditModal = (problem) => {
    setSelectedProblem(problem);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search problems..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#1E293B]/50 border border-[#1E293B] rounded-xl pl-10 pr-4 py-2 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
        <button 
          onClick={openNewModal}
          className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors w-full sm:w-auto justify-center shadow-lg shadow-emerald-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Add Problem</span>
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1E293B] bg-[#1E293B]/30">
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Title</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Difficulty</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Topics</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B]">
              {isLoading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-slate-500">Loading problems...</td>
                </tr>
              ) : filteredProblems.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-slate-500">No problems found. Start tracking!</td>
                </tr>
              ) : (
                filteredProblems.map((problem) => (
                  <tr key={problem._id} className="hover:bg-[#1E293B]/30 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={cn("px-2.5 py-1 text-xs font-medium rounded-full border", statusColors[problem.status])}>
                        {problem.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="font-medium text-white mr-2">{problem.title}</span>
                        <a href={problem.link} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-emerald-400 transition-colors">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={cn("px-2.5 py-1 text-xs font-medium rounded-full border", difficultyColors[problem.difficulty])}>
                        {problem.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {problem.topics.map(topic => (
                          <span key={topic} className="px-2 py-0.5 bg-[#1E293B] text-slate-300 text-[10px] rounded border border-slate-700">
                            {topic}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button 
                        onClick={() => openEditModal(problem)}
                        className="p-1.5 text-slate-500 hover:text-white hover:bg-[#1E293B] rounded-md transition-colors"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DSAModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        problem={selectedProblem}
        queryClient={queryClient}
      />
    </div>
  );
}

function DSAModal({ isOpen, onClose, problem, queryClient }) {
  const [formData, setFormData] = useState({
    title: "",
    link: "",
    difficulty: "Easy",
    status: "To Do",
    topics: "",
    notes: "",
  });

  // Use useEffect to populate data without causing hydration mismatch
  useEffect(() => {
    if (problem) {
      setFormData({
        title: problem.title || "",
        link: problem.link || "",
        difficulty: problem.difficulty || "Easy",
        status: problem.status || "To Do",
        topics: problem.topics ? problem.topics.join(", ") : "",
        notes: problem.notes || "",
      });
    } else {
      setFormData({
        title: "",
        link: "",
        difficulty: "Easy",
        status: "To Do",
        topics: "",
        notes: "",
      });
    }
  }, [problem, isOpen]);

  const saveMutation = useMutation({
    mutationFn: async (data) => {
      // Convert comma separated string to array
      const payload = {
        ...data,
        topics: data.topics.split(",").map(t => t.trim()).filter(Boolean)
      };

      const url = problem ? `/api/dsa/${problem._id}` : `/api/dsa`;
      const method = problem ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to save problem");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dsa"] });
      onClose();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      if (!problem) return;
      const res = await fetch(`/api/dsa/${problem._id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete problem");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dsa"] });
      onClose();
    },
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md glass-card border-[#1E293B] shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 pointer-events-none" />
        
        <div className="flex items-center justify-between p-6 border-b border-[#1E293B] relative z-10">
          <h2 className="text-xl font-bold text-white">
            {problem ? "Edit Problem" : "New Problem"}
          </h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-[#1E293B]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); saveMutation.mutate(formData); }} className="p-6 space-y-4 relative z-10">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Title</label>
            <input 
              required
              type="text" 
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              placeholder="e.g. Two Sum"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Link</label>
            <input 
              required
              type="url" 
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              placeholder="https://leetcode.com/..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Difficulty</label>
              <select 
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Status</label>
              <select 
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              >
                <option value="To Do">To Do</option>
                <option value="Attempted">Attempted</option>
                <option value="Solved">Solved</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Topics (comma separated)</label>
            <input 
              type="text" 
              value={formData.topics}
              onChange={(e) => setFormData({ ...formData, topics: e.target.value })}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              placeholder="Arrays, Hash Table, Pointers..."
            />
          </div>

          <div className="pt-4 flex items-center justify-between">
            {problem ? (
              <button 
                type="button" 
                onClick={() => deleteMutation.mutate()}
                className="px-4 py-2.5 text-sm font-medium text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition-colors"
                disabled={deleteMutation.isPending}
              >
                {deleteMutation.isPending ? "Deleting..." : "Delete"}
              </button>
            ) : <div />}
            
            <div className="flex space-x-3">
              <button 
                type="button" 
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-[#1E293B] rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={saveMutation.isPending}
                className="px-6 py-2.5 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-colors shadow-lg shadow-emerald-500/20 flex items-center"
              >
                {saveMutation.isPending ? "Saving..." : <><Check className="w-4 h-4 mr-1"/> Save</>}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
