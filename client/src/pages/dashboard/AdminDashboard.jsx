import React, { useState } from "react";
import { useSelector } from "react-redux";
import {
  Users,
  Building,
  CreditCard,
  ShieldCheck,
  Sparkles,
  QrCode,
  BookOpen,
  PlusCircle,
  Activity,
  CheckCircle,
  FileText,
  UserCheck,
  DollarSign,
  Briefcase,
  AlertCircle,
  BarChart2,
  Lock,
} from "lucide-react";

export const AdminDashboard = () => {
  const { user } = useSelector((state) => state.auth);

  const [activeTab, setActiveTab] = useState("overview");

  // User Management state simulation
  const [userList, setUserList] = useState([
    { id: 1, name: "Alexander Wright", email: "admin@campussync.edu", role: "super_admin", dept: "Administration", status: "Active" },
    { id: 2, name: "Dr. Eleanor Vance", email: "principal@campussync.edu", role: "principal", dept: "Executive Office", status: "Active" },
    { id: 3, name: "Prof. Marcus Sterling", email: "hod.cse@campussync.edu", role: "hod", dept: "Computer Science", status: "Active" },
    { id: 4, name: "Sarah Jenkins", email: "teacher@campussync.edu", role: "teacher", dept: "Computer Science", status: "Active" },
    { id: 5, name: "Aryan Sharma", email: "student@campussync.edu", role: "student", dept: "Computer Science", status: "Active" },
  ]);

  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserRole, setNewUserRole] = useState("student");
  const [statusMsg, setStatusMsg] = useState("");

  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;

    const created = {
      id: userList.length + 1,
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      dept: "Computer Science & Engineering",
      status: "Active",
    };

    setUserList([...userList, created]);
    setStatusMsg(`User "${newUserName}" created successfully as ${newUserRole.replace("_", " ")}!`);
    setNewUserName("");
    setNewUserEmail("");
    setTimeout(() => setStatusMsg(""), 4000);
  };

  const departments = [
    { name: "Computer Science & Engineering", code: "CSE", students: 450, faculty: 28, hod: "Prof. Marcus Sterling" },
    { name: "Electronics & Communication", code: "ECE", students: 380, faculty: 22, hod: "Dr. Rajiv Kumar" },
    { name: "Mechanical Engineering", code: "MECH", students: 280, faculty: 18, hod: "Prof. Anita Roy" },
    { name: "Information Technology", code: "IT", students: 140, faculty: 17, hod: "Prof. S. N. Gupta" },
  ];

  const systemAuditLogs = [
    { time: "10:45 AM", user: "admin@campussync.edu", action: "Updated RBAC permissions for HOD role", status: "Success" },
    { time: "10:12 AM", user: "teacher@campussync.edu", action: "Generated 5-Min Dynamic QR Token CS-401", status: "Success" },
    { time: "09:30 AM", user: "student@campussync.edu", action: "Verified GPS Geofence Check-In (50m Radius)", status: "Success" },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Admin Welcome Hero Card */}
      <div className="glass-card rounded-3xl p-6 border border-slate-800 bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <img
            src={user?.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"}
            alt={user?.first_name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-rose-500/40 shadow-lg shadow-rose-500/20"
          />
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-rose-400 mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>COLLEGE EXECUTIVE COMMAND CENTER</span>
            </div>
            <h2 className="text-2xl font-bold text-white">Welcome back, {user?.first_name} {user?.last_name}!</h2>
            <p className="text-xs text-slate-400 mt-1">
              Role: <span className="uppercase text-rose-300 font-bold">{user?.role?.replace("_", " ")}</span> | Campus Tenant ID: `CAMPUS-SYNC-2026-HQ` | Security Status: 100% Compliant
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {["overview", "users", "departments", "audit"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                activeTab === tab
                  ? "bg-rose-600 text-white shadow-lg shadow-rose-600/30"
                  : "bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Executive Stat Cards (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Total Campus Enrolment</span>
            <Users className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">1,250 Students</div>
          <div className="text-[11px] text-emerald-400 mt-1 font-semibold">85 Faculty Members</div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Academic Departments</span>
            <Building className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">4 Active Depts</div>
          <div className="text-[11px] text-cyan-400 mt-1 font-semibold">CSE, ECE, MECH, IT</div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Fee Revenue Collection</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-400">$450,000</div>
          <div className="text-[11px] text-slate-400 mt-1 font-semibold">92% Cleared Rate</div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>System Audit Health</span>
            <ShieldCheck className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">100% Compliant</div>
          <div className="text-[11px] text-rose-400 mt-1 font-semibold">Zero Vulnerability Alerts</div>
        </div>
      </div>

      {/* 3. Main Admin Tab Views */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Department Breakdown */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-5 border border-slate-800">
            <h3 className="text-sm font-bold text-white mb-4 flex items-center space-x-2">
              <Building className="w-4 h-4 text-indigo-400" />
              <span>Department Enrolment & Faculty Allocation</span>
            </h3>
            <div className="space-y-3">
              {departments.map((d) => (
                <div key={d.code} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{d.name} ({d.code})</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">HOD: {d.hod}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-cyan-400">{d.students} Students</div>
                    <div className="text-[10px] text-slate-500">{d.faculty} Faculty</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Executive Insights */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-2xl p-5 border border-slate-800 bg-gradient-to-b from-rose-950/40 to-slate-900">
              <div className="flex items-center space-x-2 text-xs font-bold text-rose-300 mb-3">
                <Sparkles className="w-4 h-4 text-rose-400 animate-pulse" />
                <span>Executive Governance AI Analytics</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Campus-wide attendance is averaging **88.2%**. Fee revenue collection is currently at **92%** ($450,000 collected out of $489,000 total dues).
              </p>
              <button
                onClick={() => alert("Compiling Campus Executive Performance PDF Report...")}
                className="w-full py-2.5 px-4 rounded-xl bg-rose-600/30 hover:bg-rose-600/50 border border-rose-500/40 text-rose-200 font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <span>Download Executive Campus Report</span>
              </button>
            </div>
          </div>

        </div>
      )}

      {activeTab === "users" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* User Directory */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-5 border border-slate-800">
            <h3 className="text-sm font-bold text-white mb-4 flex items-center space-x-2">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Multi-Role User Directory & RBAC Status</span>
            </h3>
            <div className="space-y-3">
              {userList.map((u) => (
                <div key={u.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{u.name}</div>
                    <div className="text-[11px] text-slate-400">{u.email} • {u.dept}</div>
                  </div>
                  <div className="text-right">
                    <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold uppercase">
                      {u.role.replace("_", " ")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add New User Form */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-5 border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <PlusCircle className="w-4 h-4 text-emerald-400" />
              <span>Register New Campus Account</span>
            </h3>

            {statusMsg && (
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                {statusMsg}
              </div>
            )}

            <form onSubmit={handleCreateUser} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="e.g. Dr. Vikram Sen"
                  required
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="name@campussync.edu"
                  required
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Assign Role Persona</label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs font-semibold"
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="hod">HOD</option>
                  <option value="principal">Principal</option>
                  <option value="super_admin">Super Admin</option>
                  <option value="parent">Parent</option>
                  <option value="librarian">Librarian</option>
                  <option value="accounts">Accounts Officer</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-xs shadow-md shadow-emerald-500/20 flex items-center justify-center space-x-2 cursor-pointer transition-all"
              >
                <span>Create User Account</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {activeTab === "audit" && (
        <div className="glass-card rounded-2xl p-5 border border-slate-800">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-rose-400" />
            <span>Security Audit & System Action Logs</span>
          </h3>
          <div className="space-y-3">
            {systemAuditLogs.map((log, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-100">{log.action}</div>
                  <div className="text-[11px] text-slate-400">{log.time} • Invoked by: {log.user}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
