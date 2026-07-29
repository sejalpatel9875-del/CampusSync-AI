import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginSuccess, setError, setLoading } from "../../store/slices/authSlice.js";
import apiClient from "../../services/apiClient.js";
import { Sparkles, Shield, KeyRound, UserCheck, ArrowRight, Bot } from "lucide-react";

export const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("student@campussync.edu");
  const [password, setPassword] = useState("Password@123");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errMessage, setErrMessage] = useState("");

  const quickRoles = [
    { label: "Student", email: "student@campussync.edu", badge: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40" },
    { label: "Teacher", email: "teacher@campussync.edu", badge: "bg-purple-500/20 text-purple-300 border-purple-500/40" },
    { label: "HOD CSE", email: "hod.cse@campussync.edu", badge: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40" },
    { label: "Principal", email: "principal@campussync.edu", badge: "bg-amber-500/20 text-amber-300 border-amber-500/40" },
    { label: "Super Admin", email: "admin@campussync.edu", badge: "bg-rose-500/20 text-rose-300 border-rose-500/40" },
    { label: "Parent", email: "parent@campussync.edu", badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" },
    { label: "Librarian", email: "librarian@campussync.edu", badge: "bg-blue-500/20 text-blue-300 border-blue-500/40" },
    { label: "Accounts", email: "accounts@campussync.edu", badge: "bg-teal-500/20 text-teal-300 border-teal-500/40" },
    { label: "Placement", email: "placement@campussync.edu", badge: "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40" },
    { label: "Hostel Warden", email: "warden@campussync.edu", badge: "bg-orange-500/20 text-orange-300 border-orange-500/40" },
    { label: "Transport", email: "transport@campussync.edu", badge: "bg-yellow-500/20 text-yellow-300 border-yellow-500/40" },
    { label: "QA Auditor", email: "qa@campussync.edu", badge: "bg-pink-500/20 text-pink-300 border-pink-500/40" },
    { label: "Visitor", email: "visitor@campussync.edu", badge: "bg-slate-500/20 text-slate-300 border-slate-500/40" },
  ];

  const handleLogin = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    setErrMessage("");
    dispatch(setLoading(true));

    try {
      const response = await apiClient.post("/auth/login", { email, password });
      dispatch(loginSuccess(response.data));
      navigate("/dashboard");
    } catch (err) {
      setErrMessage(err.message || "Invalid credentials.");
      dispatch(setError(err.message));
    } finally {
      setIsSubmitting(false);
      dispatch(setLoading(false));
    }
  };

  const handleQuickSelect = (roleEmail) => {
    setEmail(roleEmail);
    setPassword("Password@123");
  };

  return (
    <div className="min-h-screen w-full bg-[#0b0f19] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Glow Gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-5xl glass-card rounded-3xl border border-slate-800/80 shadow-2xl grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        
        {/* Left Hero Branding Column */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-900/90 via-slate-900 to-indigo-950/80 p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-0.5 shadow-lg shadow-cyan-500/30">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-cyan-400" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-white">CampusSync AI</h1>
                <p className="text-xs text-cyan-400 font-semibold tracking-wider">NEXT-GEN CAMPUS ECOSYSTEM</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-100 mb-3 leading-snug">
              Intelligent Governance & Campus Management
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Unified digital platform connecting Students, Faculty, Principals, Administrators, and Parents with multi-modal AI intelligence.
            </p>

            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-xs text-slate-300">
                <Shield className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <span>Enterprise RBAC Security Model across 13 user roles</span>
              </div>
              <div className="flex items-start space-x-3 text-xs text-slate-300">
                <Bot className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                <span>Integrated Google Gemini AI Assistant & ATS Resume Builder</span>
              </div>
              <div className="flex items-start space-x-3 text-xs text-slate-300">
                <UserCheck className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>Dynamic QR & GPS Geofenced Attendance Verification</span>
              </div>
            </div>
          </div>

          <div className="mt-8 text-[11px] text-slate-500 border-t border-slate-800/80 pt-4">
            Version 1.0.0 Enterprise SaaS | Powered by React & Node.js
          </div>
        </div>

        {/* Right Form & Quick Persona Selector Column */}
        <div className="lg:col-span-7 p-8 flex flex-col justify-center">
          <h3 className="text-xl font-bold text-white mb-1">Sign In to Campus Workspace</h3>
          <p className="text-xs text-slate-400 mb-6">Enter your institutional credentials or click a demo role persona below.</p>

          {errMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
              {errMessage}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Institutional Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                placeholder="name@campussync.edu"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                placeholder="••••••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <span>{isSubmitting ? "Authenticating Session..." : "Sign In to Dashboard"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Select 13 User Personas */}
          <div className="mt-8 pt-6 border-t border-slate-800">
            <div className="flex items-center space-x-2 mb-3">
              <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-xs font-bold text-slate-300">Quick Demo Access (13 Roles Ready):</span>
            </div>
            <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto pr-1">
              {quickRoles.map((r) => (
                <button
                  key={r.email}
                  type="button"
                  onClick={() => handleQuickSelect(r.email)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-all cursor-pointer ${r.badge}`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
