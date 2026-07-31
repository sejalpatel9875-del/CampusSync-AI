'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import { 
  Bot, 
  Sparkles, 
  Mic, 
  Zap, 
  FileText, 
  BookOpen, 
  Send, 
  HelpCircle, 
  Volume2,
  Calendar,
  CheckCircle2
} from 'lucide-react';

export default function AiTutorPage() {
  const [activeMode, setActiveMode] = useState<'tutor' | 'quiz-gen' | 'notes-gen' | 'planner'>('tutor');

  // AI Tutor Messages
  const [messages, setMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([
    { sender: 'ai', text: 'Hello! I am your SkillWave AI Neural Tutor. How can I help you master 3D WebGL, AI Agents, or Fintech Architecture today?' }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isMicActive, setIsMicActive] = useState(false);

  // Quiz Generator State
  const [topicPrompt, setTopicPrompt] = useState('');
  const [generatedQuiz, setGeneratedQuiz] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Planner State
  const [targetGoal, setTargetGoal] = useState('');
  const [generatedRoadmap, setGeneratedRoadmap] = useState<string[]>([]);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    const userText = inputQuery;
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setInputQuery('');

    setTimeout(() => {
      let reply = `Based on current multi-agent patterns, "${userText}" requires combining a memory vector index with real-time tool calling execution.`;
      if (userText.toLowerCase().includes('three') || userText.toLowerCase().includes('3d')) {
        reply = `For WebGL shaders, make sure to normalize normal vectors inside the fragment shader to avoid lighting artifacts on low-poly meshes.`;
      }
      setMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
    }, 1000);
  };

  const handleGenerateQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicPrompt.trim()) return;

    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedQuiz([
        {
          question: `What is the core advantage of using ${topicPrompt} in agentic workflows?`,
          options: ['Parallel execution graphs', 'Single-threaded synchronous loops', 'Legacy DOM manipulation', 'Reduced memory overhead'],
          correct: 0,
        },
        {
          question: `How does ${topicPrompt} handle context window overflow?`,
          options: ['Trimming early messages', 'Hierarchical document summarization', 'Vector database retrieval', 'All of the above'],
          correct: 3,
        }
      ]);
    }, 1500);
  };

  const handleGenerateRoadmap = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetGoal.trim()) return;

    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedRoadmap([
        'Week 1: Fundamentals of LangChain & Multi-Agent Swarms',
        'Week 2: Vector Embedding Indexing & Hybrid Search Strategy',
        'Week 3: 3D Visualization using React Three Fiber & Shaders',
        'Week 4: Production Deployment on Vercel & Docker Containers'
      ]);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex gap-8 flex-1">
        <Sidebar />

        <main className="flex-1 space-y-8 min-w-0">
          
          {/* Header Banner */}
          <div className="p-6 rounded-3xl glass-panel border border-indigo-500/30 bg-gradient-to-r from-indigo-950/50 via-slate-950 to-purple-950/40 flex items-center justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-mono font-bold border border-cyan-500/20">
                <Bot className="w-3.5 h-3.5 text-cyan-400" />
                <span>NEURAL AI SUITE v3.2</span>
              </div>
              <h1 className="text-2xl font-extrabold text-white">AI Learning Studio</h1>
              <p className="text-xs text-slate-300">Voice Assistant, Quiz Generator, Notes Summarizer & Study Planner.</p>
            </div>
          </div>

          {/* Feature Mode Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'tutor', label: 'AI Voice Tutor', icon: Bot },
              { id: 'quiz-gen', label: 'AI Quiz Builder', icon: HelpCircle },
              { id: 'notes-gen', label: 'AI Notes Summarizer', icon: FileText },
              { id: 'planner', label: 'AI Study Roadmap', icon: Calendar },
            ].map((mode) => {
              const Icon = mode.icon;
              const isActive = activeMode === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => setActiveMode(mode.id as any)}
                  className={`p-4 rounded-2xl border text-xs font-bold flex flex-col items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                      : 'glass-panel border-white/10 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-cyan-300' : 'text-slate-400'}`} />
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>

          {/* MODE 1: AI Voice & Text Tutor */}
          {activeMode === 'tutor' && (
            <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-6">
              
              {/* Voice Visualizer Indicator */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsMicActive(!isMicActive)}
                    className={`p-3 rounded-full transition-all ${
                      isMicActive ? 'bg-pink-500 text-white animate-pulse ring-4 ring-pink-500/30' : 'bg-indigo-600 text-white'
                    }`}
                  >
                    <Mic className="w-5 h-5" />
                  </button>
                  <div>
                    <h4 className="text-xs font-bold text-white">Voice Assistant Interface</h4>
                    <p className="text-[11px] text-slate-400">
                      {isMicActive ? '🎙 Listening... Speak your doubt clearly' : 'Click mic icon to activate voice synthesis'}
                    </p>
                  </div>
                </div>

                {isMicActive && (
                  <div className="flex items-center gap-1">
                    {[40, 70, 30, 90, 50, 80, 20].map((h, i) => (
                      <div
                        key={i}
                        className="w-1 bg-cyan-400 rounded-full animate-pulse"
                        style={{ height: `${h}px`, animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Chat Display */}
              <div className="h-80 overflow-y-auto space-y-3 p-4 rounded-2xl bg-slate-900/90 border border-white/5">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-3 p-3.5 rounded-2xl text-xs leading-relaxed max-w-[85%] ${
                      m.sender === 'user'
                        ? 'ml-auto bg-indigo-600 text-white'
                        : 'mr-auto bg-slate-800 text-slate-200 border border-white/10'
                    }`}
                  >
                    {m.sender === 'ai' && <Bot className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />}
                    <p>{m.text}</p>
                  </div>
                ))}
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendChat} className="flex gap-2">
                <input
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  placeholder="Ask Neural AI tutor anything..."
                  className="flex-1 px-4 py-3 rounded-2xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-500/20"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>
          )}

          {/* MODE 2: AI Quiz Builder */}
          {activeMode === 'quiz-gen' && (
            <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Synthetic Quiz Generator</h3>
                <p className="text-xs text-slate-400">Enter any technology topic or course concept to auto-generate a quiz.</p>
              </div>

              <form onSubmit={handleGenerateQuiz} className="flex gap-2">
                <input
                  type="text"
                  value={topicPrompt}
                  onChange={(e) => setTopicPrompt(e.target.value)}
                  placeholder="e.g. Vector RAG, Three.js GLSL Shaders, Rust Futures"
                  className="flex-1 px-4 py-3 rounded-2xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-extrabold text-xs shadow-lg flex items-center gap-2"
                >
                  {isGenerating ? <Sparkles className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                  <span>Generate Quiz</span>
                </button>
              </form>

              {generatedQuiz.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <h4 className="text-sm font-bold text-cyan-300">Generated Knowledge Checks</h4>
                  {generatedQuiz.map((q, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-white/10 space-y-3">
                      <p className="text-xs font-bold text-white">Q{idx + 1}: {q.question}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt: string, oIdx: number) => (
                          <div key={oIdx} className="p-2.5 rounded-xl bg-slate-800/80 text-xs text-slate-300 border border-white/5">
                            {opt}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* MODE 4: AI Study Planner */}
          {activeMode === 'planner' && (
            <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Personalized Study Roadmap Planner</h3>
                <p className="text-xs text-slate-400">Tell AI your goal (e.g., "Become an AI Software Engineer in 4 weeks").</p>
              </div>

              <form onSubmit={handleGenerateRoadmap} className="flex gap-2">
                <input
                  type="text"
                  value={targetGoal}
                  onChange={(e) => setTargetGoal(e.target.value)}
                  placeholder="e.g. Build Autonomous AI Agents & 3D Web Apps"
                  className="flex-1 px-4 py-3 rounded-2xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-lg flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Build Roadmap</span>
                </button>
              </form>

              {generatedRoadmap.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <h4 className="text-sm font-bold text-cyan-300">Customized Learning Schedule</h4>
                  {generatedRoadmap.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-white/10 flex items-center gap-3 text-xs text-slate-200">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
