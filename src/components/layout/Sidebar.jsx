"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Briefcase, 
  Code2, 
  FolderGit2, 
  BookOpen, 
  ServerCog,
  BrainCircuit,
  CalendarCheck,
  FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard, color: "text-white" },
  { name: "Applications", href: "/applications", icon: Briefcase, color: "text-[#3B82F6]" },
  { name: "DSA Tracker", href: "/dsa", icon: Code2, color: "text-[#10B981]" },
  { name: "Projects", href: "/projects", icon: FolderGit2, color: "text-[#8B5CF6]" },
  { name: "Learning", href: "/learning", icon: BookOpen, color: "text-[#F97316]" },
  { name: "System Design", href: "/system-design", icon: ServerCog, color: "text-[#06B6D4]" },
  { name: "Deep Work", href: "/deep-work", icon: BrainCircuit, color: "text-[#EC4899]" },
  { name: "Weekly Review", href: "/review", icon: CalendarCheck, color: "text-[#FCD34D]" },
  { name: "Resume Builder", href: "/resume", icon: FileText, color: "text-slate-300" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-[#1E293B] bg-[#0B0F19] flex flex-col hidden md:flex h-screen sticky top-0">
      <div className="h-16 flex items-center px-6 border-b border-[#1E293B]">
        <h1 className="font-bold text-xl tracking-tight gradient-primary">Progrex</h1>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-[#1E293B]/80 text-white shadow-sm" 
                  : "text-slate-400 hover:bg-[#1E293B]/50 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? item.color : "text-slate-500 group-hover:text-slate-300")} />
              <span className="font-medium text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#1E293B]">
        <div className="glass-card p-4 rounded-xl flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500" />
          <div>
            <p className="text-sm font-medium text-white">Student</p>
            <p className="text-xs text-slate-400">Level 12</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
