'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLmsStore } from '@/store/useLmsStore';
import { 
  LayoutDashboard, 
  BookOpen, 
  Bot, 
  Award, 
  Trophy, 
  PlusCircle, 
  BarChart3, 
  Users, 
  Tag, 
  HelpCircle,
  Video,
  FileCheck,
  Settings,
  Sparkles,
  LucideIcon
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  highlight?: boolean;
}

export default function Sidebar() {
  const pathname = usePathname();
  const { role } = useLmsStore();

  const studentNav: NavItem[] = [
    { label: 'Explore Courses', href: '/', icon: BookOpen },
    { label: 'My Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'AI Study Suite', href: '/ai-tutor', icon: Bot, highlight: true },
    { label: 'Certificates', href: '/certificates', icon: Award },
    { label: 'Leaderboard', href: '/leaderboard', icon: Trophy },
  ];

  const teacherNav: NavItem[] = [
    { label: 'Teacher Studio', href: '/teacher', icon: LayoutDashboard },
    { label: 'Course Builder', href: '/teacher?tab=builder', icon: PlusCircle },
    { label: 'Student Progress', href: '/teacher?tab=students', icon: Users },
    { label: 'Revenue Analytics', href: '/teacher?tab=analytics', icon: BarChart3 },
  ];

  const adminNav: NavItem[] = [
    { label: 'Admin Dashboard', href: '/admin', icon: LayoutDashboard },
    { label: 'Manage Courses', href: '/admin?tab=courses', icon: BookOpen },
    { label: 'Manage Users', href: '/admin?tab=users', icon: Users },
    { label: 'Coupons & Sales', href: '/admin?tab=coupons', icon: Tag },
    { label: 'Support Tickets', href: '/admin?tab=support', icon: HelpCircle },
  ];

  const currentNav = role === 'admin' ? adminNav : role === 'teacher' ? teacherNav : studentNav;

  return (
    <aside className="w-64 shrink-0 hidden md:block">
      <div className="sticky top-24 glass-panel rounded-3xl p-4 border border-white/10 shadow-2xl space-y-6">
        
        {/* Role Badge Indicator */}
        <div className="px-3 py-2 rounded-2xl bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-cyan-900/40 border border-white/10 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-cyan-300 uppercase tracking-widest block">Active View</span>
            <span className="text-xs font-bold text-white capitalize">{role} Workspace</span>
          </div>
          <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {currentNav.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-3 rounded-2xl text-xs font-semibold transition-all relative group ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${item.highlight ? 'text-cyan-400' : ''}`} />
                <span>{item.label}</span>
                {item.highlight && (
                  <span className="ml-auto text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 animate-pulse">
                    AI 3D
                  </span>
                )}
                {isActive && (
                  <span className="absolute right-2 w-1.5 h-1.5 rounded-full bg-white shadow-glow" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* AI Tutor Card CTA */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950/80 via-purple-950/60 to-slate-900 border border-indigo-500/30 text-center space-y-2 relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-indigo-500/10 rounded-full blur-xl pointer-events-none" />
          <div className="w-9 h-9 rounded-xl bg-indigo-600/40 mx-auto flex items-center justify-center border border-indigo-400/30">
            <Bot className="w-5 h-5 text-cyan-300 animate-bounce" />
          </div>
          <h4 className="text-xs font-bold text-white">AI Neural Tutor</h4>
          <p className="text-[10px] text-slate-400">Ask real-time code questions & auto-summarize videos.</p>
          <Link
            href="/ai-tutor"
            className="block w-full py-2 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md shadow-cyan-500/20 transition-all"
          >
            Launch AI Assistant
          </Link>
        </div>

      </div>
    </aside>
  );
}
