"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Download, FileText, Save, Plus, X, Trash2,
  User, Mail, Phone, Link2, Globe, GraduationCap, Briefcase, Code2
} from "lucide-react";
import { cn } from "@/lib/utils";

const emptyExperience = { company: "", role: "", duration: "", description: "" };
const emptyProject = { name: "", techStack: "", description: "" };
const emptyEducation = { institution: "", degree: "", year: "" };

export default function ResumeBuilderPage() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("personal");
  const [skillInput, setSkillInput] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    github: "",
    linkedin: "",
    summary: "",
    skills: [],
    experience: [],
    projects: [],
    education: [],
  });

  const { data: resume, isLoading } = useQuery({
    queryKey: ["resume"],
    queryFn: async () => {
      const res = await fetch("/api/resume");
      if (!res.ok) throw new Error("Failed to fetch resume");
      const json = await res.json();
      return json.data;
    },
  });

  useEffect(() => {
    if (resume) {
      setFormData({
        name: resume.name || "",
        title: resume.title || "",
        email: resume.email || "",
        phone: resume.phone || "",
        github: resume.github || "",
        linkedin: resume.linkedin || "",
        summary: resume.summary || "",
        skills: resume.skills || [],
        experience: resume.experience || [],
        projects: resume.projects || [],
        education: resume.education || [],
      });
    }
  }, [resume]);

  const saveMutation = useMutation({
    mutationFn: async (data) => {
      const res = await fetch("/api/resume", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to save resume");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resume"] });
    },
  });

  const handleSave = () => saveMutation.mutate(formData);

  // Skill helpers
  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
      setSkillInput("");
    }
  };
  const removeSkill = (skill) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
  };

  // Array helpers
  const addItem = (key, empty) => setFormData({ ...formData, [key]: [...formData[key], { ...empty }] });
  const removeItem = (key, idx) => setFormData({ ...formData, [key]: formData[key].filter((_, i) => i !== idx) });
  const updateItem = (key, idx, field, value) => {
    const updated = [...formData[key]];
    updated[idx] = { ...updated[idx], [field]: value };
    setFormData({ ...formData, [key]: updated });
  };

  const tabs = [
    { id: "personal", label: "Personal", icon: User },
    { id: "skills", label: "Skills", icon: Code2 },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "projects", label: "Projects", icon: FileText },
    { id: "education", label: "Education", icon: GraduationCap },
  ];

  if (isLoading) {
    return <div className="space-y-6"><div className="glass-card p-6 min-h-[600px] animate-pulse bg-[#1E293B]/50" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Resume Builder</h2>
          <p className="text-sm text-slate-400 mt-1">Edit your resume and see a live preview</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleSave}
            disabled={saveMutation.isPending}
            className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saveMutation.isPending ? "Saving..." : "Save Resume"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-12rem)]">
        
        {/* LEFT: Editor Panel */}
        <div className="glass-card flex flex-col overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-[#1E293B] bg-[#1E293B]/30 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center space-x-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2",
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-400 bg-blue-500/5"
                    : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-[#1E293B]/50"
                )}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5 custom-scrollbar">
            
            {/* Personal Tab */}
            {activeTab === "personal" && (
              <div className="space-y-4">
                <InputField label="Full Name" icon={<User className="w-4 h-4" />} value={formData.name} onChange={v => setFormData({ ...formData, name: v })} placeholder="John Doe" />
                <InputField label="Professional Title" icon={<Briefcase className="w-4 h-4" />} value={formData.title} onChange={v => setFormData({ ...formData, title: v })} placeholder="Software Engineer" />
                <InputField label="Email" icon={<Mail className="w-4 h-4" />} value={formData.email} onChange={v => setFormData({ ...formData, email: v })} placeholder="john@example.com" />
                <InputField label="Phone" icon={<Phone className="w-4 h-4" />} value={formData.phone} onChange={v => setFormData({ ...formData, phone: v })} placeholder="+91 9876543210" />
                <InputField label="GitHub" icon={<Link2 className="w-4 h-4" />} value={formData.github} onChange={v => setFormData({ ...formData, github: v })} placeholder="github.com/johndoe" />
                <InputField label="LinkedIn" icon={<Globe className="w-4 h-4" />} value={formData.linkedin} onChange={v => setFormData({ ...formData, linkedin: v })} placeholder="linkedin.com/in/johndoe" />
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Summary</label>
                  <textarea
                    value={formData.summary}
                    onChange={e => setFormData({ ...formData, summary: e.target.value })}
                    placeholder="A brief professional summary..."
                    rows={4}
                    className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
                  />
                </div>
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === "skills" && (
              <div className="space-y-4">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addSkill())}
                    placeholder="Type a skill and press Enter..."
                    className="flex-1 bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                  <button onClick={addSkill} className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map(skill => (
                    <span key={skill} className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#1E293B] text-slate-200 text-xs font-medium rounded-full border border-slate-700 group">
                      <span>{skill}</span>
                      <button onClick={() => removeSkill(skill)} className="text-slate-500 hover:text-rose-400 transition-colors">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  {formData.skills.length === 0 && <p className="text-sm text-slate-500">No skills added yet.</p>}
                </div>
              </div>
            )}

            {/* Experience Tab */}
            {activeTab === "experience" && (
              <div className="space-y-4">
                {formData.experience.map((exp, idx) => (
                  <div key={idx} className="glass-card p-4 space-y-3 relative border border-[#1E293B]">
                    <button onClick={() => removeItem("experience", idx)} className="absolute top-3 right-3 text-slate-500 hover:text-rose-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    <input value={exp.company} onChange={e => updateItem("experience", idx, "company", e.target.value)} placeholder="Company Name" className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50" />
                    <input value={exp.role} onChange={e => updateItem("experience", idx, "role", e.target.value)} placeholder="Role / Position" className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50" />
                    <input value={exp.duration} onChange={e => updateItem("experience", idx, "duration", e.target.value)} placeholder="Duration (e.g. Jan 2024 - Present)" className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50" />
                    <textarea value={exp.description} onChange={e => updateItem("experience", idx, "description", e.target.value)} placeholder="Describe your responsibilities..." rows={3} className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50 resize-none" />
                  </div>
                ))}
                <button onClick={() => addItem("experience", emptyExperience)} className="w-full flex items-center justify-center space-x-2 border-2 border-dashed border-[#1E293B] hover:border-blue-500/50 rounded-xl py-3 text-slate-400 hover:text-blue-400 transition-colors text-sm">
                  <Plus className="w-4 h-4" /><span>Add Experience</span>
                </button>
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === "projects" && (
              <div className="space-y-4">
                {formData.projects.map((proj, idx) => (
                  <div key={idx} className="glass-card p-4 space-y-3 relative border border-[#1E293B]">
                    <button onClick={() => removeItem("projects", idx)} className="absolute top-3 right-3 text-slate-500 hover:text-rose-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    <input value={proj.name} onChange={e => updateItem("projects", idx, "name", e.target.value)} placeholder="Project Name" className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50" />
                    <input value={proj.techStack} onChange={e => updateItem("projects", idx, "techStack", e.target.value)} placeholder="Tech Stack (e.g. React, Node.js, MongoDB)" className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50" />
                    <textarea value={proj.description} onChange={e => updateItem("projects", idx, "description", e.target.value)} placeholder="Describe what you built..." rows={3} className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50 resize-none" />
                  </div>
                ))}
                <button onClick={() => addItem("projects", emptyProject)} className="w-full flex items-center justify-center space-x-2 border-2 border-dashed border-[#1E293B] hover:border-purple-500/50 rounded-xl py-3 text-slate-400 hover:text-purple-400 transition-colors text-sm">
                  <Plus className="w-4 h-4" /><span>Add Project</span>
                </button>
              </div>
            )}

            {/* Education Tab */}
            {activeTab === "education" && (
              <div className="space-y-4">
                {formData.education.map((edu, idx) => (
                  <div key={idx} className="glass-card p-4 space-y-3 relative border border-[#1E293B]">
                    <button onClick={() => removeItem("education", idx)} className="absolute top-3 right-3 text-slate-500 hover:text-rose-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    <input value={edu.institution} onChange={e => updateItem("education", idx, "institution", e.target.value)} placeholder="Institution Name" className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50" />
                    <input value={edu.degree} onChange={e => updateItem("education", idx, "degree", e.target.value)} placeholder="Degree (e.g. B.Tech in Computer Science)" className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50" />
                    <input value={edu.year} onChange={e => updateItem("education", idx, "year", e.target.value)} placeholder="Year (e.g. 2020 - 2024)" className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50" />
                  </div>
                ))}
                <button onClick={() => addItem("education", emptyEducation)} className="w-full flex items-center justify-center space-x-2 border-2 border-dashed border-[#1E293B] hover:border-emerald-500/50 rounded-xl py-3 text-slate-400 hover:text-emerald-400 transition-colors text-sm">
                  <Plus className="w-4 h-4" /><span>Add Education</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Live Preview Panel */}
        <div className="glass-card p-0 overflow-hidden flex flex-col">
          <div className="bg-[#1E293B]/80 px-4 py-3 border-b border-[#1E293B] flex items-center space-x-2">
            <div className="flex space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            </div>
            <span className="text-xs text-slate-400 font-mono ml-4">resume-preview.pdf</span>
          </div>
          <div className="flex-1 bg-white p-8 overflow-y-auto custom-scrollbar">
            <div className="text-slate-900 max-w-2xl mx-auto" style={{ fontFamily: "'Georgia', serif" }}>
              
              {/* Header */}
              <div className="text-center mb-6 border-b-2 border-slate-800 pb-4">
                <h1 className="text-2xl font-bold uppercase tracking-[0.2em] mb-1">
                  {formData.name || "Your Name"}
                </h1>
                {formData.title && <p className="text-sm text-slate-600 mb-2">{formData.title}</p>}
                <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-slate-500">
                  {formData.email && <span>{formData.email}</span>}
                  {formData.phone && <span>• {formData.phone}</span>}
                  {formData.github && <span>• {formData.github}</span>}
                  {formData.linkedin && <span>• {formData.linkedin}</span>}
                </div>
              </div>

              {/* Summary */}
              {formData.summary && (
                <div className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.15em] mb-2 text-slate-800 border-b border-slate-300 pb-1">Summary</h2>
                  <p className="text-xs leading-relaxed text-slate-700">{formData.summary}</p>
                </div>
              )}

              {/* Skills */}
              {formData.skills.length > 0 && (
                <div className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.15em] mb-2 text-slate-800 border-b border-slate-300 pb-1">Technical Skills</h2>
                  <p className="text-xs text-slate-700">{formData.skills.join("  •  ")}</p>
                </div>
              )}

              {/* Experience */}
              {formData.experience.length > 0 && (
                <div className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.15em] mb-2 text-slate-800 border-b border-slate-300 pb-1">Experience</h2>
                  <div className="space-y-3">
                    {formData.experience.map((exp, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-sm font-bold text-slate-800">{exp.role || "Role"}</h3>
                          <span className="text-[10px] text-slate-500">{exp.duration}</span>
                        </div>
                        <p className="text-xs text-slate-600 italic">{exp.company || "Company"}</p>
                        {exp.description && <p className="text-xs text-slate-700 mt-1 leading-relaxed">{exp.description}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {formData.projects.length > 0 && (
                <div className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.15em] mb-2 text-slate-800 border-b border-slate-300 pb-1">Projects</h2>
                  <div className="space-y-3">
                    {formData.projects.map((proj, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-sm font-bold text-slate-800">{proj.name || "Project"}</h3>
                          {proj.techStack && <span className="text-[10px] text-slate-500">{proj.techStack}</span>}
                        </div>
                        {proj.description && <p className="text-xs text-slate-700 mt-1 leading-relaxed">{proj.description}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              {formData.education.length > 0 && (
                <div className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.15em] mb-2 text-slate-800 border-b border-slate-300 pb-1">Education</h2>
                  <div className="space-y-3">
                    {formData.education.map((edu, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-sm font-bold text-slate-800">{edu.institution || "Institution"}</h3>
                          <span className="text-[10px] text-slate-500">{edu.year}</span>
                        </div>
                        <p className="text-xs text-slate-600 italic">{edu.degree}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Empty State */}
              {!formData.name && formData.skills.length === 0 && formData.experience.length === 0 && formData.projects.length === 0 && formData.education.length === 0 && (
                <div className="text-center py-16 text-slate-400">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                  <p className="text-sm">Start filling in your details on the left to see a live preview here.</p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// Reusable Input component
function InputField({ label, icon, value, onChange, placeholder }) {
  return (
    <div>
      <label className="flex items-center space-x-1.5 text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
        {icon}
        <span>{label}</span>
      </label>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
      />
    </div>
  );
}
