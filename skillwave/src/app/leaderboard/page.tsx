'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import { MOCK_LEADERBOARD } from '@/data/mockData';
import { Trophy, Flame, Award, Sparkles, Star } from 'lucide-react';

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex gap-8 flex-1">
        <Sidebar />

        <main className="flex-1 space-y-8 min-w-0">
          
          {/* Header Banner */}
          <div className="p-6 rounded-3xl glass-panel border border-amber-500/30 bg-gradient-to-r from-amber-950/40 via-slate-950 to-purple-950/40 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-mono text-amber-400 uppercase tracking-widest font-bold">GAMIFIED LEARNING LEAGUE</span>
              <h1 className="text-2xl font-extrabold text-white">Global Leaderboard</h1>
              <p className="text-xs text-slate-300">Earn XP by completing video lessons, passing quizzes & maintaining daily streaks.</p>
            </div>
            <Trophy className="w-12 h-12 text-amber-400 opacity-90" />
          </div>

          {/* Top 3 Podiums */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
            {MOCK_LEADERBOARD.slice(0, 3).map((user) => (
              <div
                key={user.rank}
                className={`p-6 rounded-3xl glass-panel border space-y-4 text-center relative ${
                  user.rank === 1
                    ? 'border-amber-500/60 bg-amber-500/10 shadow-2xl shadow-amber-500/20 scale-105 order-1 sm:order-2'
                    : user.rank === 2
                    ? 'border-slate-400/40 bg-slate-800/40 order-2 sm:order-1'
                    : 'border-amber-700/40 bg-amber-900/20 order-3'
                }`}
              >
                <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center font-extrabold text-lg bg-slate-900 border border-white/20">
                  {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : '🥉'}
                </div>
                <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-white/20" />
                <div>
                  <h3 className="text-base font-bold text-white">{user.name}</h3>
                  <span className="text-xs font-mono text-purple-300 font-bold">{user.xp.toLocaleString()} XP</span>
                </div>
                <div className="flex items-center justify-center gap-4 text-xs text-slate-400 pt-2 border-t border-white/10 font-mono">
                  <span className="flex items-center gap-1"><Flame className="w-3.5 h-3.5 text-amber-400" /> {user.streakDays}d</span>
                  <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5 text-purple-400" /> {user.badgesCount} Badges</span>
                </div>
              </div>
            ))}
          </div>

          {/* Full Ranks Table */}
          <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-4">
            <h3 className="text-sm font-bold text-white">All Rank Standings</h3>

            <div className="space-y-2">
              {MOCK_LEADERBOARD.map((user) => (
                <div
                  key={user.rank}
                  className={`p-4 rounded-2xl flex items-center justify-between border transition-all ${
                    user.name.includes('You')
                      ? 'bg-indigo-600/30 border-indigo-500/60 shadow-lg shadow-indigo-500/20'
                      : 'bg-slate-900/60 border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="w-8 font-mono font-extrabold text-sm text-slate-400">#{user.rank}</span>
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{user.name}</h4>
                      <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono">
                        <span className="text-amber-400">{user.streakDays} Day Streak</span>
                        <span>•</span>
                        <span>{user.badgesCount} Badges</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-purple-300 font-mono">{user.xp.toLocaleString()} XP</span>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
