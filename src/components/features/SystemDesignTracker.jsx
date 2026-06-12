"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Search, Trash2, Save, Server, Database, Cloud, Network, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

const complexityIcons = {
  Beginner: Network,
  Intermediate: Database,
  Advanced: Server,
};

import ReactMarkdown from "react-markdown";

export function SystemDesignTracker() {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [isPreview, setIsPreview] = useState(false);
  
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    complexity: "Intermediate",
    status: "To Learn",
  });

  const { data: topics = [], isLoading } = useQuery({
    queryKey: ["systemdesign"],
    queryFn: async () => {
      const res = await fetch("/api/systemdesign");
      if (!res.ok) throw new Error("Failed to fetch topics");
      const json = await res.json();
      return json.data || [];
    },
  });

  const filteredTopics = topics.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    if (selectedTopic) {
      setFormData({
        title: selectedTopic.title,
        content: selectedTopic.content,
        complexity: selectedTopic.complexity,
        status: selectedTopic.status,
      });
      setIsPreview(true);
    } else {
      setFormData({
        title: "",
        content: "",
        complexity: "Intermediate",
        status: "To Learn",
      });
      setIsPreview(false);
    }
  }, [selectedTopic]);

  const saveMutation = useMutation({
    mutationFn: async (data) => {
      const url = selectedTopic ? `/api/systemdesign/${selectedTopic._id}` : `/api/systemdesign`;
      const method = selectedTopic ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to save topic");
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["systemdesign"] });
      if (!selectedTopic && data?.data) {
        setSelectedTopic(data.data);
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`/api/systemdesign/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete topic");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["systemdesign"] });
      setSelectedTopic(null);
    },
  });

  const handleCreateNew = () => {
    setSelectedTopic(null);
    setIsPreview(false);
  };

  const handleSave = () => {
    if (!formData.title || !formData.content) return;
    saveMutation.mutate(formData);
  };

  const handleDelete = () => {
    if (selectedTopic && window.confirm("Are you sure you want to delete this topic?")) {
      deleteMutation.mutate(selectedTopic._id);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
      {/* Sidebar: List of Topics */}
      <div className="glass-card flex flex-col overflow-hidden col-span-1 border-r border-[#1E293B]">
        <div className="p-4 border-b border-[#1E293B] space-y-4">
          <button 
            onClick={handleCreateNew}
            className="w-full flex items-center justify-center space-x-2 bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-lg shadow-cyan-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>New Topic</span>
          </button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {isLoading ? (
            <div className="text-slate-500 text-sm text-center py-4">Loading...</div>
          ) : filteredTopics.length === 0 ? (
            <div className="text-slate-500 text-sm text-center py-4">No topics found.</div>
          ) : (
            filteredTopics.map(topic => {
              const Icon = complexityIcons[topic.complexity] || LayoutGrid;
              const isSelected = selectedTopic?._id === topic._id;
              
              return (
                <button
                  key={topic._id}
                  onClick={() => setSelectedTopic(topic)}
                  className={cn(
                    "w-full text-left p-3 rounded-lg flex items-start space-x-3 transition-colors group",
                    isSelected 
                      ? "bg-[#1E293B] border border-cyan-500/30" 
                      : "hover:bg-[#1E293B]/50 border border-transparent"
                  )}
                >
                  <div className={cn("p-2 rounded-md mt-0.5", isSelected ? "bg-cyan-500/20 text-cyan-400" : "bg-[#0B0F19] text-slate-400 group-hover:text-slate-300")}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={cn("text-sm font-medium truncate", isSelected ? "text-white" : "text-slate-300")}>
                      {topic.title}
                    </h4>
                    <p className="text-xs text-slate-500 truncate mt-1">
                      {topic.status}
                    </p>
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
          <div className="flex space-x-4 flex-1 mr-4">
            <select
              value={formData.complexity}
              onChange={(e) => setFormData({ ...formData, complexity: e.target.value })}
              className="bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
            >
              <option value="To Learn">To Learn</option>
              <option value="Learning">Learning</option>
              <option value="Mastered">Mastered</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsPreview(!isPreview)}
              className="p-2 text-slate-400 hover:text-cyan-400 bg-[#0B0F19] border border-[#1E293B] hover:border-cyan-500/30 rounded-lg text-sm transition-colors"
            >
              {isPreview ? "Edit" : "Preview"}
            </button>
            {selectedTopic && (
              <button 
                onClick={handleDelete}
                disabled={deleteMutation.isPending}
                className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-400/10 rounded-lg transition-colors"
                title="Delete Topic"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button 
              onClick={handleSave}
              disabled={saveMutation.isPending || !formData.title || !formData.content}
              className="flex items-center space-x-2 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-400 border border-cyan-500/30 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              <span>{saveMutation.isPending ? "Saving..." : "Save"}</span>
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col p-6 space-y-4 overflow-y-auto custom-scrollbar">
          <input
            type="text"
            placeholder="Topic Title (e.g., Consistent Hashing)"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full bg-transparent text-2xl font-bold text-white placeholder:text-slate-600 focus:outline-none"
          />
          {isPreview ? (
            <div className="flex-1 overflow-y-auto prose prose-invert prose-cyan max-w-none prose-pre:bg-[#0B0F19] prose-pre:border prose-pre:border-[#1E293B]">
              <ReactMarkdown>{formData.content || "*Nothing written yet.*"}</ReactMarkdown>
            </div>
          ) : (
            <textarea
              placeholder="Document your architecture patterns and system notes here..."
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full flex-1 bg-transparent text-slate-300 placeholder:text-slate-600 focus:outline-none resize-none leading-relaxed font-mono text-sm"
            />
          )}
        </div>
      </div>
    </div>
  );
}
