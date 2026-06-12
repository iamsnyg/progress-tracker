"use client";

import { Bell, Search } from "lucide-react";
import { useSession, signIn, signOut } from "next-auth/react";

export function Header() {
  const { data: session, status } = useSession();

  return (
    <header className="h-16 border-b border-[#1E293B] bg-[#0B0F19]/80 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-50">
      <div className="flex items-center flex-1">
        <div className="relative w-64 hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search across all modules..."
            className="w-full bg-[#1E293B]/50 border border-[#1E293B] rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-pink-500 rounded-full border-2 border-[#0B0F19]"></span>
        </button>
        
        {status === "loading" ? (
          <div className="w-8 h-8 rounded-full bg-[#1E293B] animate-pulse"></div>
        ) : session ? (
          <div className="flex items-center space-x-3">
            <button onClick={() => signOut()} className="text-sm text-slate-400 hover:text-white transition-colors mr-2">
              Sign Out
            </button>
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 p-[2px]">
              <img 
                src={session.user.image || "https://github.com/shadcn.png"} 
                alt="Profile" 
                className="rounded-full w-full h-full object-cover border-2 border-[#0B0F19]"
              />
            </div>
          </div>
        ) : (
          <button 
            onClick={() => signIn()}
            className="text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl transition-colors shadow-lg shadow-indigo-500/20"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
}
