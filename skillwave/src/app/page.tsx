'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import HeroScene from '@/components/3d/HeroScene';
import CourseCard from '@/components/courses/CourseCard';
import CheckoutModal from '@/components/modals/CheckoutModal';
import { useLmsStore } from '@/store/useLmsStore';
import { 
  Sparkles, 
  Bot, 
  Cpu, 
  Zap, 
  Award, 
  ShieldCheck, 
  PlayCircle, 
  Check, 
  ArrowRight, 
  Globe, 
  Code2, 
  Terminal,
  Search,
  Star
} from 'lucide-react';

export default function HomePage() {
  const { courses, searchQuery, setCheckoutCourse } = useLmsStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Artificial Intelligence', 'Web Development & 3D Design', 'Fintech & Systems Engineering'];

  const filteredCourses = courses.filter((c) => {
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Top Glass Navbar */}
      <Navbar />

      {/* Main Layout Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex gap-8 flex-1">
        
        {/* Adaptive Sidebar */}
        <Sidebar />

        {/* Content Body */}
        <main className="flex-1 space-y-12 min-w-0">
          
          {/* Hero Section with Interactive 3D WebGL Canvas */}
          <section className="relative space-y-6">
            
            {/* Top Announcement Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill border border-indigo-500/30 text-xs font-semibold text-indigo-300">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
              <span>SkillWave 3.0 Release: Autonomous AI Tutor & 3D Interactive WebGL Sandbox</span>
            </div>

            {/* Headline */}
            <div className="space-y-4 max-w-3xl">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white">
                Learn Next-Gen Tech in <span className="text-gradient">Immersive 3D</span> & AI
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                SkillWave empowers developers, quant engineers, and 3D creators with hands-on multi-agent AI simulations, HLS adaptive video streams, real-time code execution, and verified Web3 certificates.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#courses"
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-extrabold text-xs tracking-wider uppercase shadow-xl shadow-indigo-500/25 transition-all flex items-center gap-2"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/ai-tutor"
                className="px-6 py-3.5 rounded-2xl glass-panel hover:bg-white/10 text-white font-bold text-xs tracking-wider uppercase border border-white/15 transition-all flex items-center gap-2"
              >
                <Bot className="w-4 h-4 text-cyan-400" />
                <span>Launch AI Tutor</span>
              </Link>
            </div>

            {/* Three.js Interactive WebGL Hero Canvas */}
            <div className="pt-4">
              <HeroScene />
            </div>

          </section>

          {/* Platform Live Stats Grid */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Active Learners', val: '24,500+', icon: Globe, color: 'text-cyan-400' },
              { label: 'AI Simulations', val: '1.2M+', icon: Bot, color: 'text-purple-400' },
              { label: 'Course Completion Rate', val: '94.8%', icon: ShieldCheck, color: 'text-emerald-400' },
              { label: 'Avg Rating', val: '4.96/5', icon: Star, color: 'text-amber-400' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="p-4 rounded-2xl glass-panel border border-white/10 flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-white/10">
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white">{stat.val}</h3>
                    <p className="text-[11px] text-slate-400">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </section>

          {/* Featured Courses Section */}
          <section id="courses" className="space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <span>Curated Masterclasses</span>
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                </h2>
                <p className="text-xs text-slate-400">Production-ready engineering & 3D design roadmaps</p>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      selectedCategory === cat
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/20'
                        : 'glass-pill text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>

          </section>

          {/* AI Features Showcase Section */}
          <section className="p-8 rounded-3xl glass-panel border border-indigo-500/30 bg-gradient-to-br from-indigo-950/40 via-slate-950 to-purple-950/30 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-mono font-bold border border-cyan-500/20">
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                <span>POWERED BY AGENTIC LLMs</span>
              </div>
              <h2 className="text-3xl font-extrabold text-white">Next-Gen AI Learning Suite</h2>
              <p className="text-xs text-slate-300">
                Experience dynamic real-time doubt solving, automated video summarization, synthetic quiz generation, and individualized learning roadmaps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Real-Time AI Doubt Solver',
                  desc: 'Ask complex coding questions directly in the video player context with code block execution previews.',
                  icon: Bot,
                  tag: 'Context Aware',
                },
                {
                  title: 'AI Note Summarizer',
                  desc: 'Automatically extract key takeaways, equations, and code snippets from video lesson timestamps into PDF/Markdown.',
                  icon: Terminal,
                  tag: 'Auto Markdown',
                },
                {
                  title: 'Adaptive Quiz Engine',
                  desc: 'Generates tailored multiple-choice knowledge checks based on your weak areas and track performance.',
                  icon: Zap,
                  tag: 'Gamified XP',
                },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div key={feat.title} className="p-6 rounded-2xl bg-slate-900/80 border border-white/10 space-y-4 hover:border-cyan-500/40 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <span className="text-[10px] font-mono text-purple-300 uppercase px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20">
                      {feat.tag}
                    </span>
                    <h3 className="text-base font-bold text-white">{feat.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Pricing Tiers Section */}
          <section className="space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-2xl font-bold text-white">Transparent Pricing Plans</h2>
              <p className="text-xs text-slate-400">Unlock full access to 3D masterclasses & AI tutoring tools.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Free Tier */}
              <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="text-xs font-mono text-slate-400 uppercase">Starter</span>
                  <h3 className="text-2xl font-extrabold text-white">$0 <span className="text-xs font-normal text-slate-400">/ forever</span></h3>
                  <p className="text-xs text-slate-400">Access to introductory lessons & public discussions.</p>
                  <ul className="space-y-2 text-xs text-slate-300 pt-2">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 3 Preview Lessons</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Public Community Q&A</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Standard 720p Player</li>
                  </ul>
                </div>
                <button
                  onClick={() => setCheckoutCourse(courses[0])}
                  className="w-full py-3 rounded-2xl glass-pill hover:bg-white/10 text-white font-bold text-xs"
                >
                  Start Free
                </button>
              </div>

              {/* Pro Tier (Featured) */}
              <div className="p-6 rounded-3xl glass-panel border-2 border-indigo-500/60 bg-gradient-to-b from-indigo-950/40 via-slate-950 to-purple-950/40 space-y-6 flex flex-col justify-between relative shadow-2xl shadow-indigo-500/20">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 text-slate-950 font-bold text-[10px] uppercase tracking-wider shadow-md">
                  Most Popular
                </div>
                <div className="space-y-4">
                  <span className="text-xs font-mono text-cyan-300 uppercase">Pro Engineer</span>
                  <h3 className="text-2xl font-extrabold text-white">$89 <span className="text-xs font-normal text-slate-400">/ one-time</span></h3>
                  <p className="text-xs text-slate-300">Lifetime access to all masterclasses, 3D labs & AI suite.</p>
                  <ul className="space-y-2 text-xs text-slate-200 pt-2">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400" /> All 3D Courses & Future Updates</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400" /> Unlimited AI Tutor & Doubt Solver</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400" /> 4K HLS Adaptive Video Stream</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400" /> Web3 Verifiable Certificates</li>
                  </ul>
                </div>
                <button
                  onClick={() => setCheckoutCourse(courses[0])}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-500/25"
                >
                  Get Pro Pass
                </button>
              </div>

              {/* Team Tier */}
              <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="text-xs font-mono text-slate-400 uppercase">Team Swarm</span>
                  <h3 className="text-2xl font-extrabold text-white">$299 <span className="text-xs font-normal text-slate-400">/ year</span></h3>
                  <p className="text-xs text-slate-400">For engineering teams, labs, and educational seats.</p>
                  <ul className="space-y-2 text-xs text-slate-300 pt-2">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 10 Developer Licenses</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Dedicated Admin Dashboard</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Priority API Quota for AI Tutor</li>
                  </ul>
                </div>
                <button
                  onClick={() => setCheckoutCourse(courses[1])}
                  className="w-full py-3 rounded-2xl glass-pill hover:bg-white/10 text-white font-bold text-xs"
                >
                  Contact Sales
                </button>
              </div>
            </div>
          </section>

        </main>

      </div>

      {/* Global Checkout Modal */}
      <CheckoutModal />

      {/* Footer */}
      <footer className="mt-12 border-t border-white/10 glass-panel py-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-white">SkillWave AI LMS</span>
            <span>© 2026 SkillWave Technologies. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/certificates" className="hover:text-white transition-colors">Verify Certificate</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
