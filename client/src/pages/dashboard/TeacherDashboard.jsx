import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  QrCode,
  BookOpen,
  Users,
  Sparkles,
  Award,
  PlusCircle,
  CheckCircle,
  Clock,
  FileText,
  TrendingUp,
  AlertTriangle,
  Send,
  BarChart2,
} from "lucide-react";
import apiClient from "../../services/apiClient.js";

export const TeacherDashboard = () => {
  const { user } = useSelector((state) => state.auth);

  // Dynamic QR session launcher state
  const [subjectCode, setSubjectCode] = useState("CS-401");
  const [activeQR, setActiveQR] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // New assignment publishing form state
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [publishStatus, setPublishStatus] = useState("");

  const handleGenerateQR = async () => {
    setIsGenerating(true);
    try {
      const res = await apiClient.post("/attendance/qr/generate", { subjectCode, validMinutes: 5 });
      setActiveQR(res.data);
    } catch (err) {
      alert("QR Generation Failed: " + err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePublishAssignment = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setPublishStatus(`Assignment "${newTitle}" published successfully!`);
    setNewTitle("");
    setNewDesc("");
    setTimeout(() => setPublishStatus(""), 4000);
  };

  const assignedClasses = [
    { time: "09:00 AM - 10:00 AM", subject: "Data Structures & Algorithms", code: "CS-401", room: "Lab 3B", enrolled: 45 },
    { time: "11:30 AM - 12:30 PM", subject: "Operating Systems", code: "CS-403", room: "Hall 1C", enrolled: 42 },
  ];

  const pendingGradingSubmissions = [
    { student: "Aryan Sharma", roll: "2024-CSE-042", subject: "DBMS Indexing Lab", code: "CS-402", status: "Submitted" },
    { student: "Rohan Mehta", roll: "2024-REG-14", subject: "OS Process Scheduling", code: "CS-403", status: "Submitted" },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Teacher Welcome Hero Card */}
      <div className="glass-card rounded-3xl p-6 border border-slate-800 bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <img
            src={user?.avatar_url || "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150"}
            alt={user?.first_name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-purple-500/40 shadow-lg shadow-purple-500/20"
          />
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-purple-400 mb-1">
              <Sparkles className="w-4 h-4" />
              <span>FACULTY COMMAND CENTER</span>
            </div>
            <h2 className="text-2xl font-bold text-white">Welcome back, {user?.first_name} {user?.last_name}!</h2>
            <p className="text-xs text-slate-400 mt-1">
              {user?.designation || "Assistant Professor"} | Dept: {user?.department || "Computer Science"} | Employee ID: {user?.custom_user_id || "TCH-2026-004"}
            </p>
          </div>
        </div>

        <button
          onClick={handleGenerateQR}
          disabled={isGenerating}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-500/25 flex items-center space-x-2 transition-all cursor-pointer shrink-0"
        >
          <QrCode className="w-4 h-4" />
          <span>Launch QR Attendance Token</span>
        </button>
      </div>

      {/* 2. Stat Cards Grid (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Classes Scheduled Today</span>
            <Clock className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">2 Lectures</div>
          <div className="text-[11px] text-cyan-400 mt-1 font-semibold">CS-401 (9 AM) & CS-403 (11:30 AM)</div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Enrolled Students</span>
            <Users className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">87 Students</div>
          <div className="text-[11px] text-emerald-400 mt-1 font-semibold">Average Attendance: 88%</div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Grading Submissions</span>
            <FileText className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-amber-400">2 Pending</div>
          <div className="text-[11px] text-slate-400 mt-1 font-semibold">Requires Evaluation</div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Low-Attendance Alerts</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-extrabold text-rose-400">1 Student</div>
          <div className="text-[11px] text-rose-300 mt-1 font-semibold">&lt; 75% Threshold Alert</div>
        </div>
      </div>

      {/* 3. Main Faculty Workspace (QR Token Generator + Homework Publishing + Evaluation Queue) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 7-Column Block: Active QR Token Launcher & Today's Schedule */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Dynamic QR Token Session Launcher Card */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <QrCode className="w-4 h-4 text-purple-400" />
              <span>Dynamic QR Session Token Generator</span>
            </h3>

            <div className="flex items-center space-x-3">
              <select
                value={subjectCode}
                onChange={(e) => setSubjectCode(e.target.value)}
                className="px-3.5 py-2 rounded-xl glass-input text-xs font-semibold"
              >
                <option value="CS-401">CS-401 (Data Structures)</option>
                <option value="CS-403">CS-403 (Operating Systems)</option>
              </select>

              <button
                onClick={handleGenerateQR}
                disabled={isGenerating}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md shadow-purple-500/20 cursor-pointer"
              >
                Generate 5-Min Token
              </button>
            </div>

            {activeQR && (
              <div className="p-4 rounded-xl bg-slate-900 border border-cyan-500/40 text-center space-y-2">
                <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Active Dynamic QR Key</div>
                <div className="text-2xl font-mono font-extrabold text-white tracking-widest bg-slate-950 p-3 rounded-xl border border-slate-800">
                  {activeQR.qrToken}
                </div>
                <div className="text-[11px] text-slate-400">Classroom Projection Key • Valid for 5 minutes</div>
              </div>
            )}
          </div>

          {/* Today's Teaching Schedule */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <h3 className="text-sm font-bold text-white mb-4 flex items-center space-x-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>Today's Allocated Lectures</span>
            </h3>
            <div className="space-y-3">
              {assignedClasses.map((cls, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{cls.subject} ({cls.code})</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{cls.time} • Room: {cls.room} • {cls.enrolled} Enrolled</div>
                  </div>
                  <button
                    onClick={handleGenerateQR}
                    className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-[11px] font-semibold cursor-pointer"
                  >
                    Start QR Roll Call
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right 5-Column Block: Assignment Publishing Form & Evaluation Queue */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Publish Homework Assignment Form */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <PlusCircle className="w-4 h-4 text-emerald-400" />
              <span>Publish New Assignment</span>
            </h3>

            {publishStatus && (
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                {publishStatus}
              </div>
            )}

            <form onSubmit={handlePublishAssignment} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Assignment Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. B-Tree Rotation Implementation"
                  required
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Instructions / Description</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Enter evaluation guidelines and submission constraints..."
                  rows={2}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-xs shadow-md shadow-emerald-500/20 flex items-center justify-center space-x-2 cursor-pointer transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Publish Assignment to Students</span>
              </button>
            </form>
          </div>

          {/* Pending Submissions Evaluation Queue */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
              <FileText className="w-4 h-4 text-amber-400" />
              <span>Pending Digital Submissions</span>
            </h3>
            <div className="space-y-3">
              {pendingGradingSubmissions.map((sub, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-slate-100">{sub.student}</div>
                    <div className="text-[10px] text-slate-400">{sub.subject} ({sub.code}) • {sub.roll}</div>
                  </div>
                  <button
                    onClick={() => alert(`Reviewing submission for ${sub.student}`)}
                    className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[10px] font-bold cursor-pointer"
                  >
                    Grade & Feedback
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
