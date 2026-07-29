import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  QrCode,
  BookOpen,
  CreditCard,
  Sparkles,
  Award,
  ArrowUpRight,
  CheckCircle,
  Calendar,
  Bell,
  Clock,
  FileText,
  User,
  ShieldCheck,
  TrendingUp,
  Download,
} from "lucide-react";

export const StudentDashboard = () => {
  const { user } = useSelector((state) => state.auth);

  const todayClasses = [
    { time: "09:00 AM - 10:00 AM", subject: "Data Structures & Algorithms", code: "CS-401", room: "Lab 3B", teacher: "Sarah Jenkins" },
    { time: "10:15 AM - 11:15 AM", subject: "Database Management Systems", code: "CS-402", room: "Hall 2A", teacher: "Prof. Marcus Sterling" },
    { time: "11:30 AM - 12:30 PM", subject: "Operating Systems", code: "CS-403", room: "Hall 1C", teacher: "Sarah Jenkins" },
  ];

  const upcomingExams = [
    { date: "Aug 02, 2026", subject: "DBMS Mid-Term Exam", code: "CS-402", weightage: "30%" },
    { date: "Aug 05, 2026", subject: "DSA Practical Exam", code: "CS-401", weightage: "25%" },
  ];

  const recentNotices = [
    { title: "CampusSync AI Hackathon 2026 Registration Open", category: "Event", date: "Jul 28" },
    { title: "Mid-Semester Examination Schedule Published", category: "Exam", date: "Jul 26" },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Welcome Hero Banner & Profile Summary */}
      <div className="glass-card rounded-3xl p-6 border border-slate-800 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <img
            src={user?.avatar_url || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150"}
            alt={user?.first_name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-500/40 shadow-lg shadow-cyan-500/20"
          />
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-cyan-400 mb-1">
              <Sparkles className="w-4 h-4" />
              <span>STUDENT ACADEMIC PORTAL</span>
            </div>
            <h2 className="text-2xl font-bold text-white">Welcome back, {user?.first_name} {user?.last_name}!</h2>
            <p className="text-xs text-slate-400 mt-1">
              {user?.course || "B.Tech Computer Science"} (Sem {user?.semester || 4}) | Roll No: {user?.roll_number || "2024-CSE-042"} | Batch: {user?.batch || "2024-2028"}
            </p>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/attendance"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center space-x-2 transition-all cursor-pointer"
          >
            <QrCode className="w-4 h-4" />
            <span>Instant Check-In</span>
          </Link>
          <Link
            to="/ai-assistant"
            className="px-4 py-2.5 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-200 font-bold text-xs flex items-center space-x-2 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>AI Mentor</span>
          </Link>
        </div>
      </div>

      {/* 2. Key Performance Indicators (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Overall Attendance</span>
            <QrCode className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">88%</div>
          <div className="text-[11px] text-emerald-400 mt-1 font-semibold flex items-center space-x-1">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Exam Eligible (&gt;80%)</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Cumulative CGPA</span>
            <Award className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">3.85 / 4.0</div>
          <div className="text-[11px] text-purple-300 mt-1 font-semibold flex items-center space-x-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Rank 3 in CSE Dept</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Assignments Pending</span>
            <BookOpen className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">1 Pending</div>
          <div className="text-[11px] text-amber-400 mt-1 font-semibold">OS Scheduling Lab (Due Jul 30)</div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Fee Dues Status</span>
            <CreditCard className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-400">All Cleared</div>
          <div className="text-[11px] text-slate-400 mt-1 font-semibold">Sem 4 Receipt #REC-8841</div>
        </div>
      </div>

      {/* 3. Main Dashboard Grid (Today's Classes + Upcoming Exams + AI Insights) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 8-Column Block: Today's Classes & Enrolled Subjects */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Today's Schedule Card */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                <span>Today's Lecture Schedule</span>
              </h3>
              <span className="text-[11px] font-mono text-cyan-400">July 29, 2026</span>
            </div>
            <div className="space-y-3">
              {todayClasses.map((cls, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{cls.subject} ({cls.code})</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{cls.time} • {cls.room} • {cls.teacher}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold">
                    Upcoming
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Enrolled Courses Breakdown */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                <span>Enrolled Subjects & Attendance Breakdown</span>
              </h3>
              <Link to="/academics" className="text-xs text-cyan-400 font-semibold hover:underline flex items-center space-x-1">
                <span>View Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-3">
              {[
                { title: "Data Structures & Algorithms", code: "CS-401", teacher: "Sarah Jenkins", att: 100, status: "excellent" },
                { title: "Database Management Systems", code: "CS-402", teacher: "Prof. Marcus Sterling", att: 92, status: "good" },
                { title: "Operating Systems", code: "CS-403", teacher: "Sarah Jenkins", att: 85, status: "good" },
                { title: "Computer Networks", code: "CS-404", teacher: "Prof. Marcus Sterling", att: 75, status: "warning" },
              ].map((c) => (
                <div key={c.code} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-slate-100">{c.title}</div>
                    <div className="text-[11px] text-slate-400">{c.code} • {c.teacher}</div>
                  </div>
                  <div className="text-right">
                    <div className={`font-bold ${c.att >= 85 ? "text-emerald-400" : c.att >= 75 ? "text-amber-400" : "text-rose-400"}`}>
                      {c.att}%
                    </div>
                    <div className="text-[10px] text-slate-500">Attendance</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right 4-Column Block: AI Insights, Exams & Notices */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* AI Academic Insights Widget */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800 bg-gradient-to-b from-indigo-950/40 to-slate-900">
            <div className="flex items-center space-x-2 text-xs font-bold text-purple-300 mb-3">
              <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
              <span>Campus AI Predictive Insight</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Your overall attendance is **88%**. You require 2 more attended lectures in *Computer Networks (CS-404)* to reach the 80% mark before mid-terms.
            </p>
            <Link
              to="/ai-assistant"
              className="w-full py-2.5 px-4 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-200 font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <span>Ask AI Assistant</span>
            </Link>
          </div>

          {/* Upcoming Examinations */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Upcoming Examinations</span>
            </h3>
            <div className="space-y-3">
              {upcomingExams.map((ex, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <div className="font-bold text-slate-100">{ex.subject}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{ex.date} • Code: {ex.code} (Weight: {ex.weightage})</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Campus Notices */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
              <Bell className="w-4 h-4 text-cyan-400" />
              <span>Campus Notices</span>
            </h3>
            <div className="space-y-3">
              {recentNotices.map((n, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <div className="font-semibold text-cyan-300">{n.title}</div>
                  <div className="text-[10px] text-slate-400 mt-1">{n.category} • {n.date}</div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
