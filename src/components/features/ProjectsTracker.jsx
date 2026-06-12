"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Search, ExternalLink, MoreHorizontal, X, Check, FolderGit2 } from "lucide-react";
import { cn } from "@/lib/utils";

const statusColors = {
  "Planning": "text-slate-400 bg-slate-400/10 border-slate-400/20",
  "In Progress": "text-amber-400 bg-amber-400/10 border-amber-400/20",
  "Completed": "text-purple-400 bg-purple-400/10 border-purple-400/20",
  "Deployed": "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
};

export function ProjectsTracker() {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await fetch("/api/projects");
      if (!res.ok) throw new Error("Failed to fetch projects");
      const json = await res.json();
      return json.data || [];
    },
  });

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openNewModal = () => {
    setSelectedProject(null);
    setIsModalOpen(true);
  };

  const openEditModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#1E293B]/50 border border-[#1E293B] rounded-xl pl-10 pr-4 py-2 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
          />
        </div>
        <button 
          onClick={openNewModal}
          className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors w-full sm:w-auto justify-center shadow-lg shadow-purple-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full text-slate-500 text-center py-12">Loading projects...</div>
        ) : filteredProjects.length === 0 ? (
          <div className="col-span-full text-slate-500 text-center py-12">No projects found. Start building!</div>
        ) : (
          filteredProjects.map((project) => (
            <div key={project._id} className="glass-card p-6 flex flex-col group relative">
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => openEditModal(project)}
                  className="p-1.5 text-slate-500 hover:text-white hover:bg-[#1E293B] rounded-md transition-colors"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <FolderGit2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">{project.title}</h3>
                  <span className={cn("px-2 py-0.5 text-[10px] font-medium rounded-full border", statusColors[project.status])}>
                    {project.status}
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-400 mb-6 flex-1 line-clamp-3">
                {project.description}
              </p>
              
              <div className="space-y-4 mt-auto">
                {project.techStack && project.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map(tech => (
                      <span key={tech} className="px-2 py-1 bg-[#1E293B] text-slate-300 text-[10px] font-medium rounded border border-slate-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                
                <div className="flex items-center justify-between pt-4 border-t border-[#1E293B]">
                  {project.githubUrl ? (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-400 hover:text-purple-400 flex items-center transition-colors">
                      <ExternalLink className="w-3 h-3 mr-1" /> Source
                    </a>
                  ) : <span />}
                  
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-emerald-400 hover:text-emerald-300 flex items-center transition-colors">
                      <ExternalLink className="w-3 h-3 mr-1" /> Live Demo
                    </a>
                  ) : <span />}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <ProjectModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={selectedProject}
        queryClient={queryClient}
      />
    </div>
  );
}

function ProjectModal({ isOpen, onClose, project, queryClient }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Planning",
    techStack: "",
    githubUrl: "",
    liveUrl: "",
  });

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || "",
        description: project.description || "",
        status: project.status || "Planning",
        techStack: project.techStack ? project.techStack.join(", ") : "",
        githubUrl: project.githubUrl || "",
        liveUrl: project.liveUrl || "",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        status: "Planning",
        techStack: "",
        githubUrl: "",
        liveUrl: "",
      });
    }
  }, [project, isOpen]);

  const saveMutation = useMutation({
    mutationFn: async (data) => {
      const payload = {
        ...data,
        techStack: data.techStack.split(",").map(t => t.trim()).filter(Boolean)
      };

      const url = project ? `/api/projects/${project._id}` : `/api/projects`;
      const method = project ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to save project");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      onClose();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      if (!project) return;
      const res = await fetch(`/api/projects/${project._id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete project");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      onClose();
    },
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md glass-card border-[#1E293B] shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 pointer-events-none" />
        
        <div className="flex items-center justify-between p-6 border-b border-[#1E293B] relative z-10">
          <h2 className="text-xl font-bold text-white">
            {project ? "Edit Project" : "New Project"}
          </h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-[#1E293B]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); saveMutation.mutate(formData); }} className="p-6 space-y-4 relative z-10">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Project Title</label>
            <input 
              required
              type="text" 
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
            <textarea 
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Status</label>
            <select 
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            >
              <option value="Planning">Planning</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Deployed">Deployed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Tech Stack (comma separated)</label>
            <input 
              type="text" 
              value={formData.techStack}
              onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
              className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              placeholder="React, Node.js, MongoDB..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">GitHub URL</label>
              <input 
                type="url" 
                value={formData.githubUrl}
                onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Live URL</label>
              <input 
                type="url" 
                value={formData.liveUrl}
                onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            {project ? (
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
                className="px-6 py-2.5 text-sm font-medium text-white bg-purple-600 hover:bg-purple-500 rounded-xl transition-colors shadow-lg shadow-purple-500/20 flex items-center"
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
