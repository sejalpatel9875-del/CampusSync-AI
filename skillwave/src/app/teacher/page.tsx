'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import { 
  BarChart3, 
  PlusCircle, 
  Users, 
  DollarSign, 
  Star, 
  BookOpen, 
  CheckCircle2, 
  Upload, 
  FileText, 
  Sparkles,
  Trash2
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export default function TeacherStudioPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'builder' | 'analytics'>('overview');

  // Course Builder State
  const [courseTitle, setCourseTitle] = useState('');
  const [courseCategory, setCourseCategory] = useState('Artificial Intelligence');
  const [coursePrice, setCoursePrice] = useState('89');
  const [modules, setModules] = useState<string[]>(['Module 1: Introduction to Agentic Workflows']);
  const [newModuleName, setNewModuleName] = useState('');

  const [isSaved, setIsSaved] = useState(false);

  const revenueData = [
    { month: 'Jan', earnings: 4200 },
    { month: 'Feb', earnings: 6800 },
    { month: 'Mar', earnings: 9400 },
    { month: 'Apr', earnings: 12100 },
    { month: 'May', earnings: 15800 },
    { month: 'Jun', earnings: 19400 },
    { month: 'Jul', earnings: 24800 },
  ];

  const handleAddModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModuleName.trim()) return;
    setModules((prev) => [...prev, newModuleName]);
    setNewModuleName('');
  };

  const handleSaveCourse = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex gap-8 flex-1">
        <Sidebar />

        <main className="flex-1 space-y-8 min-w-0">
          
          {/* Header Banner */}
          <div className="p-6 rounded-3xl glass-panel border border-purple-500/30 bg-gradient-to-r from-purple-950/40 via-slate-950 to-indigo-950/40 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-mono text-purple-300 uppercase tracking-widest font-bold">INSTRUCTOR STUDIO</span>
              <h1 className="text-2xl font-extrabold text-white">Teacher Dashboard</h1>
              <p className="text-xs text-slate-300">Create masterclasses, publish quizzes & track revenue analytics.</p>
            </div>
            <button
              onClick={() => setActiveTab('builder')}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-extrabold text-xs shadow-lg flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create New Course</span>
            </button>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Revenue', val: '$24,800', icon: DollarSign, color: 'text-emerald-400' },
              { label: 'Students Enrolled', val: '4,280', icon: Users, color: 'text-cyan-400' },
              { label: 'Published Courses', val: '3', icon: BookOpen, color: 'text-purple-400' },
              { label: 'Instructor Rating', val: '4.98/5', icon: Star, color: 'text-amber-400' },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className="p-4 rounded-2xl glass-panel border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-medium">{kpi.label}</span>
                    <Icon className={`w-4 h-4 ${kpi.color}`} />
                  </div>
                  <h3 className="text-xl font-extrabold text-white">{kpi.val}</h3>
                </div>
              );
            })}
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            {[
              { id: 'overview', label: 'Overview & Sales', icon: BarChart3 },
              { id: 'builder', label: 'Course Builder Studio', icon: PlusCircle },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                      : 'glass-pill text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: Overview & Sales Analytics */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-white">Monthly Instructor Earnings ($)</h3>
                  <span className="text-xs font-mono text-emerald-400">+28.4% vs last month</span>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorEarn" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                      <YAxis stroke="#64748b" fontSize={11} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                      <Area type="monotone" dataKey="earnings" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorEarn)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Course Builder Studio */}
          {activeTab === 'builder' && (
            <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-6">
              
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Course Creation Studio</h3>
                  <p className="text-xs text-slate-400">Define course metadata, upload video streams & add modules.</p>
                </div>
                <button
                  onClick={handleSaveCourse}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs shadow-lg"
                >
                  Publish Course
                </button>
              </div>

              {isSaved && (
                <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-bold flex items-center gap-2 border border-emerald-500/30">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Course published successfully to SkillWave Catalog!</span>
                </div>
              )}

              {/* Course Meta Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">Course Title</label>
                  <input
                    type="text"
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                    placeholder="e.g. Masterclass in Quantum Neural Nets"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">Category</label>
                  <select
                    value={courseCategory}
                    onChange={(e) => setCourseCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Artificial Intelligence">Artificial Intelligence</option>
                    <option value="Web Development & 3D Design">Web Development & 3D Design</option>
                    <option value="Fintech & Systems Engineering">Fintech & Systems Engineering</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">Price ($)</label>
                  <input
                    type="number"
                    value={coursePrice}
                    onChange={(e) => setCoursePrice(e.target.value)}
                    placeholder="89"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Module Builder */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <h4 className="text-xs font-bold text-white">Modules & Chapters Builder</h4>

                <form onSubmit={handleAddModule} className="flex gap-2">
                  <input
                    type="text"
                    value={newModuleName}
                    onChange={(e) => setNewModuleName(e.target.value)}
                    placeholder="Module Title (e.g. Module 2: High Speed WebGL Canvas)"
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                  <button type="submit" className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs">
                    Add Module
                  </button>
                </form>

                <div className="space-y-3">
                  {modules.map((mod, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-white/10 space-y-3">
                      <div className="flex justify-between items-center text-xs font-bold text-white">
                        <span>{mod}</span>
                        <button
                          onClick={() => setModules((prev) => prev.filter((_, i) => i !== idx))}
                          className="text-pink-400 hover:text-pink-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Video Upload Placeholder */}
                      <div className="p-4 rounded-xl border-2 border-dashed border-white/10 text-center space-y-1 hover:border-cyan-500/40 transition-colors">
                        <Upload className="w-5 h-5 text-slate-400 mx-auto" />
                        <span className="text-xs text-slate-300 block font-semibold">Drag and drop MP4 video stream or PDF notes</span>
                        <span className="text-[10px] text-slate-500 font-mono">Supports HLS chunking & signed URLs</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
}
