'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import { MOCK_CERTIFICATES } from '@/data/mockData';
import { ShieldCheck, CheckCircle2, Award, Sparkles, ArrowLeft, Globe } from 'lucide-react';

export default function CertificateVerificationPage() {
  const cert = MOCK_CERTIFICATES[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-12 w-full space-y-8 flex-1">
        
        <Link href="/certificates" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Certificates</span>
        </Link>

        {/* Verification Success Card */}
        <div className="p-8 rounded-3xl glass-panel border border-emerald-500/40 bg-gradient-to-br from-emerald-950/20 via-slate-950 to-indigo-950/30 text-center space-y-6 shadow-2xl">
          
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40 animate-pulse">
            <ShieldCheck className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold">
              ✓ OFFICIAL VERIFIED CREDENTIAL
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Authentic SkillWave Certificate</h1>
            <p className="text-xs text-slate-300 max-w-md mx-auto">
              This credential has been cryptographically validated against SkillWave's distributed ledger node.
            </p>
          </div>

          {/* Details Table */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-white/10 text-left max-w-xl mx-auto space-y-4 text-xs">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-slate-400">Student Name</span>
              <span className="font-bold text-white">{cert.studentName}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-slate-400">Course Masterclass</span>
              <span className="font-bold text-gradient">{cert.courseTitle}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-slate-400">Completion Score</span>
              <span className="font-bold text-emerald-400">{cert.scorePercentage}%</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-slate-400">Issue Date</span>
              <span className="font-mono text-slate-200">{cert.issueDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Verification Hash</span>
              <span className="font-mono text-cyan-300 font-bold">{cert.verificationCode}</span>
            </div>
          </div>

          <div className="pt-2 text-[11px] text-slate-500 font-mono">
            Verified by SkillWave Node #772 • Timestamp 2026-07-30
          </div>

        </div>

      </main>
    </div>
  );
}
