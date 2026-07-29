import React, { useState } from "react";
import { useSelector } from "react-redux";
import apiClient from "../../services/apiClient.js";
import { Bot, Send, Sparkles, FileText, Download, Mic, Volume2 } from "lucide-react";

export const AIChatbotPage = () => {
  const { user } = useSelector((state) => state.auth);

  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "model",
      text: `Hello ${user?.first_name || "Student"}! I am your **CampusSync AI Academic Mentor**. How can I assist you with your courses, attendance predictions, or placement preparation today?`,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [resumeData, setResumeData] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSendPrompt = async (e) => {
    e?.preventDefault();
    if (!prompt.trim()) return;

    const userText = prompt;
    setPrompt("");
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setIsLoading(true);

    try {
      const res = await apiClient.post("/ai/chat", { prompt: userText });
      const replyText = res.data.reply;
      setMessages((prev) => [...prev, { sender: "model", text: replyText }]);

      // Voice Text-to-Speech Output (Web Speech API)
      if ("speechSynthesis" in window) {
        const utterance = new SpeechSynthesisUtterance(replyText.replace(/\*/g, ""));
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "model", text: "Apologies, I encountered an issue processing your request. Please try again." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceInput = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Speech recognition is not supported in your browser.");
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setPrompt(transcript);
    };
  };

  const handleGenerateResume = async () => {
    try {
      const res = await apiClient.get("/ai/resume");
      setResumeData(res.data);
    } catch (err) {
      alert("Failed generating resume: " + err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Bot className="w-6 h-6 text-purple-400" />
            <span>CampusSync AI Mentor & Voice Assistant</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Powered by Google Gemini NLP Engine, Voice Web Speech Synthesis & Automated ATS Resume Generation
          </p>
        </div>

        <button
          onClick={handleGenerateResume}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-500/20 flex items-center space-x-2 transition-all cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>Generate ATS Resume</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: AI Conversation Box */}
        <div className="lg:col-span-7 glass-card rounded-2xl p-5 border border-slate-800 flex flex-col h-[520px]">
          {/* Chat Header */}
          <div className="pb-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
              <span className="text-xs font-bold text-white">Interactive Academic Mentor Assistant</span>
            </div>
            {isSpeaking && (
              <div className="flex items-center space-x-1 text-xs text-cyan-400">
                <Volume2 className="w-4 h-4 animate-bounce" />
                <span className="text-[10px] font-bold">Speaking...</span>
              </div>
            )}
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto py-4 space-y-3.5 pr-2">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === "user"
                      ? "bg-cyan-600/30 text-cyan-100 border border-cyan-500/40 rounded-br-none"
                      : "bg-slate-900 text-slate-200 border border-slate-800 rounded-bl-none"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="p-3.5 rounded-2xl bg-slate-900 text-slate-400 text-xs animate-pulse">
                  Campus AI Mentor thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSendPrompt} className="pt-3 border-t border-slate-800 flex items-center space-x-2">
            <button
              type="button"
              onClick={handleVoiceInput}
              title="Voice Dictation Input"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 transition-all cursor-pointer"
            >
              <Mic className="w-4 h-4" />
            </button>

            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask or dictate about attendance eligibility, assignments, or fee dues..."
              className="flex-1 px-4 py-2.5 rounded-xl glass-input text-xs"
            />
            <button
              type="submit"
              disabled={isLoading || !prompt.trim()}
              className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Right Column: ATS Resume Viewer */}
        <div className="lg:col-span-5 glass-card rounded-2xl p-5 border border-slate-800 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>ATS Resume Preview</span>
            </h3>

            {resumeData ? (
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-3 font-sans">
                <div className="border-b border-slate-800 pb-2">
                  <div className="font-bold text-white text-sm">{resumeData.fullName}</div>
                  <div className="text-[11px] text-slate-400">{resumeData.email} • {resumeData.phone}</div>
                </div>

                <div>
                  <div className="font-semibold text-cyan-400 text-[11px] uppercase tracking-wider mb-1">Education</div>
                  <div className="text-white font-medium">{resumeData.education?.degree}</div>
                  <div className="text-[11px] text-slate-400">CGPA: {resumeData.education?.cgpa} ({resumeData.education?.batch})</div>
                </div>

                <div>
                  <div className="font-semibold text-purple-400 text-[11px] uppercase tracking-wider mb-1">Core Competencies</div>
                  <div className="flex flex-wrap gap-1">
                    {resumeData.skills?.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
                Click "Generate ATS Resume" above to automatically compile your academic records into an ATS-friendly candidate resume.
              </div>
            )}
          </div>

          {resumeData && (
            <button
              onClick={() => alert("Downloading ATS PDF Resume!")}
              className="mt-4 w-full py-2.5 rounded-xl bg-cyan-600/30 hover:bg-cyan-600/50 border border-cyan-500/40 text-cyan-200 font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Standardized PDF Resume</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
