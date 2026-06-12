"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, GripVertical, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { ApplicationModal } from "./ApplicationModal";

const COLUMNS = [
  { id: "Bookmarked", label: "Bookmarked", color: "bg-slate-500" },
  { id: "Applied", label: "Applied", color: "bg-blue-500" },
  { id: "Interviewing", label: "Interviewing", color: "bg-purple-500" },
  { id: "Offer", label: "Offer", color: "bg-emerald-500" },
  { id: "Rejected", label: "Rejected", color: "bg-rose-500" },
];

export function KanbanBoard() {
  const queryClient = useQueryClient();

  const { data: applications = [], isLoading } = useQuery({
    queryKey: ["applications"],
    queryFn: async () => {
      const res = await fetch("/api/applications");
      if (!res.ok) throw new Error("Failed to fetch applications");
      const json = await res.json();
      return json.data || [];
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }) => {
      const res = await fetch(`/api/applications/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      return res.json();
    },
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ["applications"] });
      const previousApps = queryClient.getQueryData(["applications"]);
      
      queryClient.setQueryData(["applications"], (old) => 
        old?.map(app => app._id === id ? { ...app, status } : app)
      );
      
      return { previousApps };
    },
    onError: (err, newApp, context) => {
      queryClient.setQueryData(["applications"], context.previousApps);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    }
  });

  const [draggedId, setDraggedId] = useState(null);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [activeColumn, setActiveColumn] = useState("Bookmarked");

  const handleDragStart = (e, id) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e, status) => {
    e.preventDefault();
    if (draggedId) {
      updateStatus.mutate({ id: draggedId, status });
      setDraggedId(null);
    }
  };

  const openNewModal = (columnId) => {
    setSelectedApp(null);
    setActiveColumn(columnId);
    setIsModalOpen(true);
  };

  const openEditModal = (app) => {
    setSelectedApp(app);
    setIsModalOpen(true);
  };

  if (isLoading) {
    return <div className="text-slate-400">Loading applications...</div>;
  }

  return (
    <>
      <div className="flex gap-6 overflow-x-auto pb-4">
        {COLUMNS.map((column) => (
          <div 
            key={column.id} 
            className="flex-1 min-w-[280px] flex flex-col glass-card p-4 h-[calc(100vh-12rem)]"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className={cn("w-2.5 h-2.5 rounded-full", column.color)} />
                <h3 className="font-semibold text-white">{column.label}</h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#1E293B] text-slate-400 font-medium">
                  {applications.filter(app => app.status === column.id).length}
                </span>
              </div>
              <button 
                onClick={() => openNewModal(column.id)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar">
              {applications
                .filter(app => app.status === column.id)
                .map((app) => (
                  <div
                    key={app._id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, app._id)}
                    className="bg-[#1E293B]/60 hover:bg-[#1E293B] border border-slate-700/50 p-3 rounded-lg cursor-grab active:cursor-grabbing transition-colors group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-white text-sm">{app.company}</h4>
                      <button 
                        onClick={() => openEditModal(app)}
                        className="text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity hover:text-slate-300"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 mb-3">{app.role}</p>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-slate-500">
                        {new Date(app.createdAt || Date.now()).toLocaleDateString()}
                      </span>
                      <GripVertical className="w-3 h-3 text-slate-600" />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <ApplicationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        application={selectedApp}
        initialStatus={activeColumn}
      />
    </>
  );
}
