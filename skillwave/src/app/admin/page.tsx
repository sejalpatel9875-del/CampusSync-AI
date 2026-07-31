'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import { MOCK_ADMIN_ANALYTICS } from '@/data/mockData';
import { 
  ShieldAlert, 
  Users, 
  DollarSign, 
  Activity, 
  BookOpen, 
  Tag, 
  HelpCircle, 
  CheckCircle2, 
  Ban, 
  Sparkles,
  Plus
} from 'lucide-react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'users' | 'coupons' | 'system'>('users');

  const [usersList, setUsersList] = useState([
    { id: 'u1', name: 'Sora Takahashi', email: 'sora@neural.ai', role: 'student', status: 'Active' },
    { id: 'u2', name: 'Dr. Elena Rostova', email: 'elena@skillwave.com', role: 'teacher', status: 'Active' },
    { id: 'u3', name: 'Aryan Sharma', email: 'aryan@skillwave.com', role: 'admin', status: 'Active' },
    { id: 'u4', name: 'Marcus Vance', email: 'marcus@quant.io', role: 'student', status: 'Active' },
  ]);

  const [coupons, setCoupons] = useState([
    { code: 'SKILLWAVE50', discount: '50%', uses: 412, status: 'Active' },
    { code: 'PRO3D', discount: '50%', uses: 189, status: 'Active' },
    { code: 'WELCOME10', discount: '10%', uses: 890, status: 'Active' },
  ]);

  const [newCouponCode, setNewCouponCode] = useState('');

  const toggleUserRole = (id: string) => {
    setUsersList((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const nextRole = u.role === 'student' ? 'teacher' : u.role === 'teacher' ? 'admin' : 'student';
          return { ...u, role: nextRole };
        }
        return u;
      })
    );
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    setCoupons((prev) => [
      { code: newCouponCode.toUpperCase(), discount: '20%', uses: 0, status: 'Active' },
      ...prev,
    ]);
    setNewCouponCode('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex gap-8 flex-1">
        <Sidebar />

        <main className="flex-1 space-y-8 min-w-0">
          
          {/* Header Banner */}
          <div className="p-6 rounded-3xl glass-panel border border-pink-500/30 bg-gradient-to-r from-pink-950/40 via-slate-950 to-purple-950/40 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-mono text-pink-400 uppercase tracking-widest font-bold">SYSTEM CONTROL CENTER</span>
              <h1 className="text-2xl font-extrabold text-white">Platform Administration</h1>
              <p className="text-xs text-slate-300">Role management, security compliance, discounts & system node health.</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold border border-emerald-500/30">
              <Activity className="w-4 h-4 animate-pulse" />
              <span>NODES OPERATIONAL</span>
            </div>
          </div>

          {/* Admin KPI Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Revenue', val: `$${MOCK_ADMIN_ANALYTICS.totalRevenue.toLocaleString()}`, change: MOCK_ADMIN_ANALYTICS.revenueGrowth, icon: DollarSign, color: 'text-emerald-400' },
              { label: 'Active Students', val: MOCK_ADMIN_ANALYTICS.activeStudents.toLocaleString(), change: MOCK_ADMIN_ANALYTICS.studentGrowth, icon: Users, color: 'text-cyan-400' },
              { label: 'Course Completions', val: MOCK_ADMIN_ANALYTICS.courseCompletions.toLocaleString(), change: '+12.4%', icon: BookOpen, color: 'text-purple-400' },
              { label: 'System Uptime', val: MOCK_ADMIN_ANALYTICS.systemUptime, change: '100%', icon: Activity, color: 'text-pink-400' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="p-4 rounded-2xl glass-panel border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">{stat.label}</span>
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <h3 className="text-xl font-extrabold text-white">{stat.val}</h3>
                  <span className="text-[10px] text-emerald-400 font-mono">{stat.change}</span>
                </div>
              );
            })}
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            {[
              { id: 'users', label: 'User & Role Management', icon: Users },
              { id: 'coupons', label: 'Coupons & Promos', icon: Tag },
              { id: 'system', label: 'Server Metrics & Logs', icon: Activity },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-md'
                      : 'glass-pill text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: User & Role Management Table */}
          {activeTab === 'users' && (
            <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-4">
              <h3 className="text-sm font-bold text-white">Registered Users & Permissions</h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="text-slate-400 font-mono border-b border-white/10 uppercase text-[10px]">
                    <tr>
                      <th className="py-3 px-4">User</th>
                      <th className="py-3 px-4">Email</th>
                      <th className="py-3 px-4">Active Role</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {usersList.map((user) => (
                      <tr key={user.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-3 px-4 font-bold text-white">{user.name}</td>
                        <td className="py-3 px-4 text-slate-400 font-mono">{user.email}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                              user.role === 'admin'
                                ? 'bg-pink-500/20 text-pink-300 border border-pink-500/30'
                                : user.role === 'teacher'
                                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                            }`}
                          >
                            {user.role}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-emerald-400 font-mono">{user.status}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => toggleUserRole(user.id)}
                            className="px-3 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 text-[11px] font-bold border border-indigo-500/30"
                          >
                            Switch Role
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: Coupons & Discounts */}
          {activeTab === 'coupons' && (
            <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-6">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-white">Promotions & Coupon Engines</h3>
                <p className="text-xs text-slate-400">Create global promo codes for course checkouts.</p>
              </div>

              <form onSubmit={handleAddCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value)}
                  placeholder="New Promo Code (e.g. CYBER2026)"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white uppercase focus:outline-none focus:border-indigo-500"
                />
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs flex items-center gap-1.5">
                  <Plus className="w-4 h-4" />
                  <span>Add Coupon</span>
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {coupons.map((c) => (
                  <div key={c.code} className="p-4 rounded-2xl bg-slate-900 border border-white/10 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-mono font-extrabold text-sm text-cyan-300">{c.code}</span>
                      <span className="text-xs font-bold text-emerald-400">{c.discount} OFF</span>
                    </div>
                    <p className="text-[11px] text-slate-400">{c.uses} redeemed checkouts</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: System Health */}
          {activeTab === 'system' && (
            <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-4">
              <h3 className="text-sm font-bold text-white">Server Nodes & Microservices Log</h3>
              <div className="p-4 rounded-2xl bg-slate-950 font-mono text-[11px] text-emerald-400 space-y-1 overflow-x-auto">
                <p>[2026-07-30T18:02:11Z] INFO: HLS Video CDN edge node cache hit ratio: 98.4%</p>
                <p>[2026-07-30T18:02:14Z] INFO: Agentic LLM embedding vector search latency: 14ms</p>
                <p>[2026-07-30T18:02:18Z] INFO: Stripe webhook invoice.payment_succeeded verified</p>
                <p>[2026-07-30T18:02:22Z] INFO: Web3 Certificate QR cryptographic signature validated</p>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
