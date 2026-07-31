'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import { useLmsStore } from '@/store/useLmsStore';
import { MOCK_LEADERBOARD, MOCK_CERTIFICATES } from '@/data/mockData';
import { 
  Flame, 
  Award, 
  BookOpen, 
  PlayCircle, 
  CheckCircle, 
  Trophy, 
  ArrowRight, 
  FileText, 
  Sparkles,
  Zap,
  Star
} from 'lucide-react';

export default function DashboardPage() {
  const { courses, enrolledCourseIds, userXP, userStreakDays, notes, completedLessonIds } = useLmsStore();

  const enrolledCourses = courses.filter((c) => enrolledCourseIds.includes(c.id));
  const activeCourse = enrolledCourses[0] || courses[0];
  const nextLesson = activeCourse?.chapters[0]?.lessons.find((l) => !completedLessonIds.includes(l.id)) || activeCourse?.chapters[0]?.lessons[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex gap-8 flex-1">
        <Sidebar />

        <main className="flex-1 space-y-8 min-w-0">
          
          {/* Welcome & Gamification Banner */}
          <div className="p-6 md:p-8 rounded-3xl glass-panel border border-indigo-500/30 bg-gradient-to-r from-indigo-950/60 via-slate-950 to-purple-950/40 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-mono font-bold border border-cyan-500/20">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>LEVEL 14 AI ARCHITECT</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white">
                Welcome back, <span className="text-gradient">Aryan</span>!
              </h1>
              <p className="text-xs text-slate-300">
                You are on a <strong className="text-amber-400">{userStreakDays}-day streak</strong>! Keep learning today to double your XP multiplier.
              </p>
            </div>

            {/* Gamification Badges */}
            <div className="flex items-center gap-4 z-10">
              <div className="p-4 rounded-2xl glass-panel border border-amber-500/30 text-center min-w-[100px]">
                <Flame className="w-6 h-6 text-amber-400 mx-auto animate-bounce" />
                <span className="text-lg font-extrabold text-white block mt-1">{userStreakDays}</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">Streak</span>
              </div>

              <div className="p-4 rounded-2xl glass-panel border border-purple-500/30 text-center min-w-[100px]">
                <Award className="w-6 h-6 text-purple-400 mx-auto" />
                <span className="text-lg font-extrabold text-white block mt-1">{userXP.toLocaleString()}</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">Total XP</span>
              </div>
            </div>

            {/* Background Light Orb */}
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          </div>

          {/* Continue Learning Card */}
          {activeCourse && nextLesson && (
            <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
                  RESUME PLAYBACK
                </span>
                <span className="text-xs text-slate-400 font-mono">Last session: 2 hours ago</span>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-full md:w-64 h-36 rounded-2xl overflow-hidden group shrink-0">
                  <img
                    src={activeCourse.thumbnail}
                    alt={activeCourse.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shadow-lg shadow-cyan-500/50">
                      <PlayCircle className="w-7 h-7 fill-current" />
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-3 w-full">
                  <span className="text-[11px] font-bold text-indigo-300 uppercase">{activeCourse.title}</span>
                  <h3 className="text-lg font-bold text-white leading-tight">{nextLesson.title}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2">{nextLesson.summary}</p>

                  <div className="pt-2 flex items-center justify-between">
                    <Link
                      href={`/learn/${activeCourse.id}/${nextLesson.id}`}
                      className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2"
                    >
                      <span>Jump into Video</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <span className="text-xs font-mono text-slate-400">{nextLesson.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Grid Layout: Enrolled Courses & Leaderboard */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Col (2 cols): Enrolled Courses Grid */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-400" />
                  <span>My Enrolled Courses ({enrolledCourses.length})</span>
                </h3>
                <Link href="/" className="text-xs text-cyan-400 hover:underline">
                  Browse All
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {enrolledCourses.map((course) => (
                  <div key={course.id} className="p-4 rounded-2xl glass-panel border border-white/10 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <img src={course.thumbnail} alt={course.title} className="w-full h-28 rounded-xl object-cover" />
                      <h4 className="text-sm font-bold text-white line-clamp-1">{course.title}</h4>
                      <p className="text-xs text-slate-400 line-clamp-1">{course.category}</p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-400">Progress</span>
                        <span className="text-cyan-400">{course.progressPercentage}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                          style={{ width: `${course.progressPercentage}%` }}
                        />
                      </div>
                      <Link
                        href={`/learn/${course.id}/${course.chapters[0]?.lessons[0]?.id || 'les-1'}`}
                        className="block w-full py-2 text-center rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold transition-all"
                      >
                        Open Classroom
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Col (1 col): Gamified Leaderboard */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <span>Weekly Leaderboard</span>
              </h3>

              <div className="p-4 rounded-3xl glass-panel border border-white/10 space-y-3">
                {MOCK_LEADERBOARD.map((user) => (
                  <div
                    key={user.rank}
                    className={`p-3 rounded-2xl flex items-center justify-between border transition-all ${
                      user.name.includes('You')
                        ? 'bg-indigo-600/20 border-indigo-500/50 shadow-md shadow-indigo-500/10'
                        : 'bg-slate-900/60 border-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-6 text-center font-extrabold text-xs ${user.rank === 1 ? 'text-amber-400' : user.rank === 2 ? 'text-slate-300' : 'text-amber-600'}`}>
                        #{user.rank}
                      </span>
                      <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <h5 className="text-xs font-bold text-white line-clamp-1">{user.name}</h5>
                        <span className="text-[10px] text-slate-400 font-mono">{user.streakDays}d streak</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-purple-300">{user.xp.toLocaleString()} XP</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* User Saved Notes Snippets */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-cyan-400" />
              <span>Saved Personal Notes ({notes.length})</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notes.map((note) => (
                <div key={note.id} className="p-4 rounded-2xl glass-panel border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span className="text-cyan-400">Timestamp: {note.timestamp}</span>
                    <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed italic">"{note.content}"</p>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
