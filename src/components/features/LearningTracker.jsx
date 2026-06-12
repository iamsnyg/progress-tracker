"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Search, Trash2, Save, BookOpen, Video, FileText, FlaskConical, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

const categoryIcons = {
  Article: FileText,
  Video: Video,
  Book: BookOpen,
  Research: FlaskConical,
  Other: LayoutGrid,
};

import ReactMarkdown from "react-markdown";

export function LearningTracker() {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);
  const [isPreview, setIsPreview] = useState(false);
  
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "Article",
    tags: "",
  });

  const { data: notes = [], isLoading } = useQuery({
    queryKey: ["learning"],
    queryFn: async () => {
      const res = await fetch("/api/learning");
      if (!res.ok) throw new Error("Failed to fetch notes");
      const json = await res.json();
      return json.data || [];
    },
  });

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    if (selectedNote) {
      setFormData({
        title: selectedNote.title,
        content: selectedNote.content,
        category: selectedNote.category,
        tags: selectedNote.tags ? selectedNote.tags.join(", ") : "",
      });
      setIsPreview(true); // default to preview when opening existing note
    } else {
      setFormData({
        title: "",
        content: "",
        category: "Article",
        tags: "",
      });
      setIsPreview(false);
    }
  }, [selectedNote]);

  const saveMutation = useMutation({
    mutationFn: async (data) => {
      const payload = {
        ...data,
        tags: data.tags.split(",").map(t => t.trim()).filter(Boolean)
      };
      
      const url = selectedNote ? `/api/learning/${selectedNote._id}` : `/api/learning`;
      const method = selectedNote ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to save note");
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["learning"] });
      // If it was a new note, select it automatically after save
      if (!selectedNote && data?.data) {
        setSelectedNote(data.data);
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`/api/learning/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete note");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["learning"] });
      setSelectedNote(null);
    },
  });

  const handleCreateNew = () => {
    setSelectedNote(null);
    setIsPreview(false);
  };

  const handleSave = () => {
    if (!formData.title || !formData.content) return;
    saveMutation.mutate(formData);
  };

  const handleDelete = () => {
    if (selectedNote && window.confirm("Are you sure you want to delete this note?")) {
      deleteMutation.mutate(selectedNote._id);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
      {/* Sidebar: List of Notes */}
      <div className="glass-card flex flex-col overflow-hidden col-span-1 border-r border-[#1E293B]">
        <div className="p-4 border-b border-[#1E293B] space-y-4">
          <button 
            onClick={handleCreateNew}
            className="w-full flex items-center justify-center space-x-2 bg-orange-600 hover:bg-orange-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-lg shadow-orange-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>New Note</span>
          </button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {isLoading ? (
            <div className="text-slate-500 text-sm text-center py-4">Loading...</div>
          ) : filteredNotes.length === 0 ? (
            <div className="text-slate-500 text-sm text-center py-4">No notes found.</div>
          ) : (
            filteredNotes.map(note => {
              const Icon = categoryIcons[note.category] || LayoutGrid;
              const isSelected = selectedNote?._id === note._id;
              
              return (
                <button
                  key={note._id}
                  onClick={() => setSelectedNote(note)}
                  className={cn(
                    "w-full text-left p-3 rounded-lg flex items-start space-x-3 transition-colors group",
                    isSelected 
                      ? "bg-[#1E293B] border border-orange-500/30" 
                      : "hover:bg-[#1E293B]/50 border border-transparent"
                  )}
                >
                  <div className={cn("p-2 rounded-md mt-0.5", isSelected ? "bg-orange-500/20 text-orange-400" : "bg-[#0B0F19] text-slate-400 group-hover:text-slate-300")}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={cn("text-sm font-medium truncate", isSelected ? "text-white" : "text-slate-300")}>
                      {note.title}
                    </h4>
                    <p className="text-xs text-slate-500 truncate mt-1">
                      {note.tags && note.tags.length > 0 ? note.tags.join(", ") : "No tags"}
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
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-orange-500/50"
            >
              <option value="Article">Article</option>
              <option value="Video">Video</option>
              <option value="Book">Book</option>
              <option value="Research">Research</option>
              <option value="Other">Other</option>
            </select>
            <input
              type="text"
              placeholder="Tags (comma separated)..."
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="flex-1 bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-1.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-orange-500/50"
            />
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsPreview(!isPreview)}
              className="p-2 text-slate-400 hover:text-orange-400 bg-[#0B0F19] border border-[#1E293B] hover:border-orange-500/30 rounded-lg text-sm transition-colors"
            >
              {isPreview ? "Edit" : "Preview"}
            </button>
            {selectedNote && (
              <button 
                onClick={handleDelete}
                disabled={deleteMutation.isPending}
                className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-400/10 rounded-lg transition-colors"
                title="Delete Note"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button 
              onClick={handleSave}
              disabled={saveMutation.isPending || !formData.title || !formData.content}
              className="flex items-center space-x-2 bg-orange-600/20 hover:bg-orange-600/30 text-orange-400 border border-orange-500/30 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              <span>{saveMutation.isPending ? "Saving..." : "Save"}</span>
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col p-6 space-y-4 overflow-y-auto custom-scrollbar">
          <input
            type="text"
            placeholder="Note Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full bg-transparent text-2xl font-bold text-white placeholder:text-slate-600 focus:outline-none"
          />
          {isPreview ? (
            <div className="flex-1 overflow-y-auto prose prose-invert prose-orange max-w-none prose-pre:bg-[#0B0F19] prose-pre:border prose-pre:border-[#1E293B]">
              <ReactMarkdown>{formData.content || "*Nothing written yet.*"}</ReactMarkdown>
            </div>
          ) : (
            <textarea
              placeholder="Start typing your notes here (Markdown supported)..."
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
