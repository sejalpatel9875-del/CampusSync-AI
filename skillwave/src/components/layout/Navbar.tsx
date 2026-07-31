'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLmsStore, UserRole } from '@/store/useLmsStore';
import { 
  Sparkles, 
  Search, 
  Sun, 
  Moon, 
  Bell, 
  ShieldAlert, 
  Flame, 
  Award, 
  UserCheck, 
  GraduationCap, 
  Briefcase, 
  LayoutDashboard,
  CheckCircle2,
  LucideIcon
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { role, setRole, isDarkMode, toggleTheme, userXP, userStreakDays, searchQuery, setSearchQuery } = useLmsStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const rolesList: { id: UserRole; label: string; icon: LucideIcon; color: string }[] = [
    { id: 'student', label: 'Student Mode', icon: GraduationCap, color: 'text-cyan-400' },
    { id: 'teacher', label: 'Teacher Studio', icon: Briefcase, color: 'text-purple-400' },
    { id: 'admin', label: 'Admin Control', icon: ShieldAlert, color: 'text-pink-400' },
  ];

  const currentRoleObj = rolesList.find((r) => r.id === role);
  const ActiveRoleIcon = currentRoleObj?.icon;

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/10 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Logo & Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-[1.5px] shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                Skill<span className="text-gradient">Wave</span>
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-md">
                3D AI
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">Next-Gen LMS Platform</p>
          </div>
        </Link>

        {/* Global Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search AI courses, lessons, notes, tutors..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/60 border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 transition-all"
          />
        </div>

        {/* Role Switcher & Action Controls */}
        <div className="flex items-center gap-3">
          
          {/* Quick Role Switcher Pill */}
          <div className="relative">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl glass-pill hover:bg-white/10 text-xs font-semibold text-white border border-white/15 transition-all shadow-sm"
            >
              {ActiveRoleIcon && <ActiveRoleIcon className={`w-4 h-4 ${currentRoleObj?.color}`} />}
              <span className="hidden sm:inline">{currentRoleObj?.label}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
            </button>

            {showRoleMenu && (
              <div className="absolute right-0 mt-2 w-48 rounded-2xl glass-panel p-2 shadow-2xl border border-white/15 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Switch Active Role
                </div>
                {rolesList.map((r) => {
                  const Icon = r.icon;
                  const isActive = role === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => {
                        setRole(r.id);
                        setShowRoleMenu(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                        isActive ? 'bg-indigo-600/30 text-white border border-indigo-500/40' : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${r.color}`} />
                        <span>{r.label}</span>
                      </div>
                      {isActive && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Gamification Counters (XP & Streak) */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold">
              <Flame className="w-4 h-4 text-amber-400 animate-bounce" />
              <span>{userStreakDays} Days</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-bold">
              <Award className="w-4 h-4 text-purple-400" />
              <span>{userXP.toLocaleString()} XP</span>
            </div>
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl glass-pill hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
            title="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-slate-400" />}
          </button>

          {/* Notifications Popover */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-xl glass-pill hover:bg-white/10 text-slate-300 hover:text-white transition-colors relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl glass-panel p-4 shadow-2xl border border-white/15 z-50">
                <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Notifications</h4>
                  <span className="text-[10px] text-cyan-400">2 New</span>
                </div>
                <div className="space-y-3">
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/5 text-xs">
                    <p className="font-semibold text-white">🎉 Quiz Passed with 98%</p>
                    <p className="text-slate-400 text-[11px]">AI Agent Architecture Certificate is now unlocked!</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/5 text-xs">
                    <p className="font-semibold text-white">⚡ AI Tutor Update</p>
                    <p className="text-slate-400 text-[11px]">New RAG indexing model attached to Module 2.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar */}
          <Link
            href="/dashboard"
            className="flex items-center gap-2 p-1 rounded-full glass-pill hover:ring-2 hover:ring-indigo-500/50 transition-all"
          >
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"
              alt="User Avatar"
              className="w-8 h-8 rounded-full object-cover border border-white/20"
            />
          </Link>

        </div>

      </div>
    </header>
  );
}
