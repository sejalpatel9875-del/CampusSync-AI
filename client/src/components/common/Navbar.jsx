import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../store/slices/authSlice.js";
import { LogOut, Bell, Bot, Sparkles, UserCheck } from "lucide-react";

export const Navbar = ({ onOpenAIChat }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-card border-b border-slate-800/80 px-6 py-3.5 flex items-center justify-between">
      {/* Brand Logo & Platform Title */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-0.5 shadow-lg shadow-cyan-500/20">
          <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
          </div>
        </div>
        <div>
          <h1 className="text-lg font-bold bg-gradient-to-r from-white via-slate-200 to-cyan-400 bg-clip-text text-transparent">
            CampusSync AI
          </h1>
          <p className="text-[11px] text-cyan-400/90 font-medium tracking-wide">
            ENTERPRISE EDTECH ECOSYSTEM
          </p>
        </div>
      </div>

      {/* Action Controls & User Profile */}
      <div className="flex items-center space-x-4">
        {/* Campus AI Assistant Trigger */}
        <button
          onClick={onOpenAIChat}
          className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600/30 to-purple-600/30 hover:from-indigo-600/50 hover:to-purple-600/50 border border-indigo-500/40 text-indigo-200 text-xs font-semibold shadow-sm transition-all"
        >
          <Bot className="w-4 h-4 text-purple-400" />
          <span>Ask AI Assistant</span>
        </button>

        {/* Notifications Button */}
        <button className="p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 text-slate-300 transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400 ring-2 ring-slate-900" />
        </button>

        {/* User Pill */}
        {user && (
          <div className="flex items-center space-x-3 pl-3 border-l border-slate-800">
            <img
              src={user.avatar_url}
              alt={user.first_name}
              className="w-9 h-9 rounded-full object-cover border border-cyan-500/40 shadow-sm"
            />
            <div className="hidden md:block text-left">
              <div className="text-xs font-semibold text-white flex items-center space-x-1">
                <span>{user.first_name} {user.last_name}</span>
                <UserCheck className="w-3 h-3 text-cyan-400 inline" />
              </div>
              <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">
                {user.role?.replace("_", " ")}
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Logout Session"
              className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 transition-all"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
