'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import { useLmsStore } from '@/store/useLmsStore';
import { MOCK_QUIZ_QUESTIONS } from '@/data/mockData';
import confetti from 'canvas-confetti';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Settings, 
  CheckCircle2, 
  Bot, 
  FileText, 
  HelpCircle, 
  MessageSquare, 
  Download, 
  Sparkles, 
  Send, 
  ChevronRight, 
  ChevronDown,
  BookOpen,
  Award,
  ArrowLeft,
  Eye
} from 'lucide-react';

export default function VideoClassroomPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params?.courseId as string;
  const lessonId = params?.lessonId as string;

  const { courses, markLessonCompleted, completedLessonIds, notes, addNote } = useLmsStore();
  const videoRef = useRef<HTMLVideoElement>(null);

  const course = courses.find((c) => c.id === courseId) || courses[0];
  const allLessons = course.chapters.flatMap((c) => c.lessons);
  const currentLesson = allLessons.find((l) => l.id === lessonId) || allLessons[0];

  // Video State
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [quality, setQuality] = useState('1080p');
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [currentTime, setCurrentTime] = useState('00:00');

  // Workdesk Tab State
  const [activeTab, setActiveTab] = useState<'ai-tutor' | 'notes' | 'quiz' | 'discussion'>('ai-tutor');

  // AI Doubt Solver State
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([
    { sender: 'ai', text: `Hello! I am your AI Neural Assistant for "${currentLesson.title}". Ask me any code questions or ask for a concept breakdown!` }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Notes state
  const [newNoteText, setNewNoteText] = useState('');

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) videoRef.current.playbackRate = speed;
    setShowSpeedMenu(false);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const mins = Math.floor(videoRef.current.currentTime / 60);
    const secs = Math.floor(videoRef.current.currentTime % 60);
    setCurrentTime(`${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    const userMsg = inputQuery;
    setChatMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputQuery('');
    setIsAiThinking(true);

    setTimeout(() => {
      let aiReply = `Great question regarding timestamp ${currentTime}! In ${currentLesson.title}, the main execution relies on asynchronous state loops. Make sure to validate vector dimensions before calling cosine similarity methods.`;
      if (userMsg.toLowerCase().includes('quiz') || userMsg.toLowerCase().includes('summary')) {
        aiReply = `Summary of ${currentLesson.title}: 1. Agent memory architecture. 2. Vector indexing. 3. Graph database edges.`;
      }
      setChatMessages((prev) => [...prev, { sender: 'ai', text: aiReply }]);
      setIsAiThinking(false);
    }, 1200);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    addNote({
      courseId,
      lessonId,
      timestamp: currentTime,
      content: newNoteText,
    });
    setNewNoteText('');
  };

  const handleAnswerSelect = (questionId: string, optionIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    MOCK_QUIZ_QUESTIONS.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    });
    const percentage = Math.round((score / MOCK_QUIZ_QUESTIONS.length) * 100);
    setQuizScore(percentage);
    setQuizSubmitted(true);
    markLessonCompleted(currentLesson.id);

    if (percentage >= 70) {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      {/* Classroom Sub-Header */}
      <div className="bg-slate-900/80 border-b border-white/10 px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="p-1.5 rounded-xl glass-pill hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h2 className="text-xs font-mono text-cyan-400 uppercase tracking-wider">{course.title}</h2>
            <h1 className="text-sm sm:text-base font-bold text-white line-clamp-1">{currentLesson.title}</h1>
          </div>
        </div>

        <button
          onClick={() => markLessonCompleted(currentLesson.id)}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            completedLessonIds.includes(currentLesson.id)
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{completedLessonIds.includes(currentLesson.id) ? 'Completed (+150 XP)' : 'Mark Completed'}</span>
        </button>
      </div>

      {/* Main Classroom Workspace Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2 Cols): Video Player & Interactive Workdesk Tabs */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Next-Gen Video Player Frame */}
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden glass-panel border border-white/15 bg-black shadow-2xl group">
            
            <video
              ref={videoRef}
              src={currentLesson.videoUrl}
              onTimeUpdate={handleTimeUpdate}
              className="w-full h-full object-cover"
              onClick={togglePlay}
            />

            {/* Dynamic Watermark Anti-Piracy Overlay */}
            <div className="absolute top-4 left-4 pointer-events-none select-none opacity-40 font-mono text-[10px] text-white/70 bg-black/40 px-2 py-1 rounded backdrop-blur-xs border border-white/10">
              STUDENT: ARYAN SHARMA • IP: 192.168.1.42 • STAMP: 2026-07-30
            </div>

            {/* Quality Badge */}
            <div className="absolute top-4 right-4 px-2 py-1 rounded bg-indigo-600/80 text-white text-[10px] font-mono font-bold">
              {quality} HLS
            </div>

            {/* Custom Video Controls Overlay */}
            <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black via-black/60 to-transparent flex items-center justify-between gap-4 opacity-90 group-hover:opacity-100 transition-opacity">
              
              <div className="flex items-center gap-3">
                <button onClick={togglePlay} className="p-2 rounded-full bg-cyan-500 text-slate-950 hover:bg-cyan-400 font-bold transition-all">
                  {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                </button>
                <span className="text-xs font-mono text-white">{currentTime} / {currentLesson.duration}</span>
              </div>

              {/* Control Actions */}
              <div className="flex items-center gap-2">
                
                {/* Speed Menu */}
                <div className="relative">
                  <button
                    onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-white"
                  >
                    {playbackSpeed}x
                  </button>
                  {showSpeedMenu && (
                    <div className="absolute bottom-10 right-0 w-24 rounded-xl glass-panel p-1 border border-white/10 z-50 text-xs font-mono">
                      {[0.5, 1.0, 1.25, 1.5, 2.0].map((s) => (
                        <button
                          key={s}
                          onClick={() => handleSpeedChange(s)}
                          className={`w-full py-1 text-center rounded hover:bg-white/10 ${playbackSpeed === s ? 'text-cyan-400 font-bold' : 'text-slate-300'}`}
                        >
                          {s}x
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => {
                    if (videoRef.current) videoRef.current.requestFullscreen();
                  }}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                >
                  <Maximize className="w-4 h-4" />
                </button>

              </div>
            </div>

          </div>

          {/* Interactive Workdesk Tabs */}
          <div className="rounded-3xl glass-panel border border-white/10 overflow-hidden space-y-4 p-6">
            
            {/* Tab Selector */}
            <div className="flex items-center gap-2 border-b border-white/10 pb-4 overflow-x-auto">
              {[
                { id: 'ai-tutor', label: 'AI Doubt Solver', icon: Bot, highlight: true },
                { id: 'notes', label: 'Smart Notes', icon: FileText },
                { id: 'quiz', label: 'Knowledge Quiz', icon: HelpCircle },
                { id: 'discussion', label: 'Community Q&A', icon: MessageSquare },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20'
                        : 'glass-pill text-slate-400 hover:text-white'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${tab.highlight ? 'text-cyan-400' : ''}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: AI Doubt Solver */}
            {activeTab === 'ai-tutor' && (
              <div className="space-y-4">
                <div className="h-64 overflow-y-auto space-y-3 p-3 rounded-2xl bg-slate-900/80 border border-white/5">
                  {chatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-3 p-3 rounded-2xl text-xs leading-relaxed max-w-[85%] ${
                        msg.sender === 'user'
                          ? 'ml-auto bg-indigo-600 text-white'
                          : 'mr-auto bg-slate-800 text-slate-200 border border-white/10'
                      }`}
                    >
                      {msg.sender === 'ai' && <Bot className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />}
                      <p>{msg.text}</p>
                    </div>
                  ))}
                  {isAiThinking && (
                    <div className="flex items-center gap-2 text-xs text-cyan-400 italic">
                      <Sparkles className="w-4 h-4 animate-spin" />
                      <span>AI is analyzing current timestamp & generating explanation...</span>
                    </div>
                  )}
                </div>

                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                    placeholder="Ask a question about this lesson..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}

            {/* TAB 2: Smart Notes */}
            {activeTab === 'notes' && (
              <div className="space-y-4">
                <form onSubmit={handleSaveNote} className="space-y-2">
                  <div className="flex justify-between items-center text-xs text-slate-400">
                    <label className="font-bold text-white">Add Note at {currentTime}</label>
                    <button
                      type="button"
                      className="text-cyan-400 hover:underline flex items-center gap-1 text-[11px]"
                      onClick={() => setNewNoteText('AI Auto-Summary: Key takeaway is vector index optimization.')}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Auto AI Summarize</span>
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    placeholder="Type your timestamped note..."
                    className="w-full p-3 rounded-2xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                  <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs">
                    Save Note
                  </button>
                </form>

                <div className="space-y-2 pt-2 border-t border-white/10">
                  <h4 className="text-xs font-bold text-white">Saved Lesson Notes</h4>
                  {notes.filter((n) => n.lessonId === currentLesson.id).length === 0 ? (
                    <p className="text-xs text-slate-500">No notes saved for this lesson yet.</p>
                  ) : (
                    notes
                      .filter((n) => n.lessonId === currentLesson.id)
                      .map((note) => (
                        <div key={note.id} className="p-3 rounded-xl bg-slate-900 border border-white/5 text-xs">
                          <span className="text-cyan-400 font-mono font-bold">[{note.timestamp}]</span> {note.content}
                        </div>
                      ))
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: Quiz Engine */}
            {activeTab === 'quiz' && (
              <div className="space-y-6">
                {!quizSubmitted ? (
                  <div className="space-y-6">
                    {MOCK_QUIZ_QUESTIONS.map((q, qIdx) => (
                      <div key={q.id} className="p-4 rounded-2xl bg-slate-900 border border-white/10 space-y-3">
                        <h4 className="text-xs font-bold text-white">
                          Question {qIdx + 1}: {q.question}
                        </h4>
                        <div className="space-y-2">
                          {q.options.map((opt, optIdx) => (
                            <button
                              key={optIdx}
                              onClick={() => handleAnswerSelect(q.id, optIdx)}
                              className={`w-full p-3 rounded-xl text-left text-xs font-medium transition-all ${
                                selectedAnswers[q.id] === optIdx
                                  ? 'bg-indigo-600 text-white border border-indigo-400'
                                  : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                    <button
                      onClick={handleSubmitQuiz}
                      className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-extrabold text-xs shadow-lg"
                    >
                      Submit Quiz Answers
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-6 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
                      <Award className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Quiz Score: {quizScore}%</h3>
                    <p className="text-xs text-slate-300">
                      {quizScore >= 70 ? '🎉 Passed! You earned +150 XP and unlocked lesson badge.' : 'Try reviewing the lesson video and retry!'}
                    </p>
                    <button
                      onClick={() => setQuizSubmitted(false)}
                      className="px-4 py-2 rounded-xl bg-slate-800 text-xs text-white font-bold"
                    >
                      Retry Quiz
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: Community Discussion */}
            {activeTab === 'discussion' && (
              <div className="space-y-3 text-xs text-slate-400">
                <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-1">
                  <div className="flex justify-between font-semibold text-white">
                    <span>Sora Takahashi</span>
                    <span className="text-[10px] text-slate-500">1 day ago</span>
                  </div>
                  <p>Is cosine similarity calculated on CPU or GPU during production vector serving?</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-1">
                  <div className="flex justify-between font-semibold text-white">
                    <span>Marcus Vance</span>
                    <span className="text-[10px] text-slate-500">3 hours ago</span>
                  </div>
                  <p>Check the Pinecone/Qdrant benchmark docs in Module 1.2.</p>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Right Column (1 Col): Syllabus & Module Progress */}
        <div className="space-y-4">
          <div className="p-5 rounded-3xl glass-panel border border-white/10 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>Course Syllabus</span>
            </h3>

            <div className="space-y-3">
              {course.chapters.map((chapter) => (
                <div key={chapter.id} className="space-y-2">
                  <h4 className="text-xs font-semibold text-slate-400 border-b border-white/5 pb-1">
                    {chapter.title}
                  </h4>
                  <div className="space-y-1">
                    {chapter.lessons.map((les) => {
                      const isCurrent = les.id === currentLesson.id;
                      const isDone = completedLessonIds.includes(les.id);
                      return (
                        <Link
                          key={les.id}
                          href={`/learn/${course.id}/${les.id}`}
                          className={`flex items-center justify-between p-2.5 rounded-xl text-xs transition-all ${
                            isCurrent
                              ? 'bg-indigo-600/30 text-cyan-300 border border-indigo-500/50'
                              : 'hover:bg-white/5 text-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <Play className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                            )}
                            <span className="line-clamp-1">{les.title}</span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-500 shrink-0">{les.duration}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
