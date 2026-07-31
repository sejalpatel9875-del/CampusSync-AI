'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import { useLmsStore } from '@/store/useLmsStore';
import jsPDF from 'jspdf';
import { 
  Award, 
  Download, 
  Share2, 
  ShieldCheck, 
  QrCode, 
  ExternalLink,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function CertificatesPage() {
  const { certificates } = useLmsStore();

  const handleDownloadPDF = (cert: typeof certificates[0]) => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    // Certificate Background
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 297, 210, 'F');

    // Decorative Borders
    doc.setDrawColor(99, 102, 241);
    doc.setLineWidth(2);
    doc.rect(10, 10, 277, 190);

    // Title
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(28);
    doc.text('SKILLWAVE ACADEMY', 148, 40, { align: 'center' });

    doc.setFontSize(16);
    doc.setTextColor(6, 182, 212);
    doc.text('CERTIFICATE OF ACCOMPLISHMENT', 148, 52, { align: 'center' });

    // Recipient
    doc.setFontSize(12);
    doc.setTextColor(148, 163, 184);
    doc.text('This is proudly presented to', 148, 75, { align: 'center' });

    doc.setFontSize(26);
    doc.setTextColor(255, 255, 255);
    doc.text(cert.studentName, 148, 92, { align: 'center' });

    // Course Title
    doc.setFontSize(12);
    doc.setTextColor(148, 163, 184);
    doc.text('for successfully completing the advanced masterclass', 148, 110, { align: 'center' });

    doc.setFontSize(18);
    doc.setTextColor(168, 85, 247);
    doc.text(cert.courseTitle, 148, 126, { align: 'center' });

    // Verification Meta
    doc.setFontSize(10);
    doc.setTextColor(148, 163, 184);
    doc.text(`Issue Date: ${cert.issueDate}  |  Score: ${cert.scorePercentage}%`, 148, 150, { align: 'center' });
    doc.text(`Verification Hash ID: ${cert.verificationCode}`, 148, 160, { align: 'center' });

    doc.save(`SkillWave_Certificate_${cert.id}.pdf`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex gap-8 flex-1">
        <Sidebar />

        <main className="flex-1 space-y-8 min-w-0">
          
          {/* Header Banner */}
          <div className="p-6 rounded-3xl glass-panel border border-indigo-500/30 bg-gradient-to-r from-indigo-950/40 to-slate-950 flex items-center justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-mono font-bold border border-cyan-500/20">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>WEB3 CRYPTOGRAPHIC PROOF</span>
              </div>
              <h1 className="text-2xl font-extrabold text-white">Verified Certificates</h1>
              <p className="text-xs text-slate-300">Shareable & QR-verifiable proof of masterclass completion.</p>
            </div>
            <Award className="w-12 h-12 text-indigo-400 opacity-80" />
          </div>

          {/* Certificates Grid */}
          <div className="space-y-6">
            {certificates.map((cert) => (
              <div key={cert.id} className="p-6 rounded-3xl glass-panel border border-white/10 space-y-6">
                
                {/* Visual Certificate Card Frame */}
                <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-950 border border-indigo-500/30 space-y-6 relative overflow-hidden text-center shadow-2xl">
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-cyan-400" />
                    <span className="font-extrabold text-sm text-white tracking-widest uppercase">SKILLWAVE ACADEMY</span>
                  </div>

                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>VERIFIED AUTHENTIC</span>
                  </div>

                  <div className="pt-6 space-y-2">
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">CERTIFICATE OF MASTERCLASS EXCELLENCE</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{cert.studentName}</h2>
                    <p className="text-xs text-slate-400">has successfully demonstrated mastery in</p>
                    <h3 className="text-lg font-bold text-gradient">{cert.courseTitle}</h3>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-slate-400 font-mono gap-2">
                    <div>
                      <span>Issued: {cert.issueDate}</span>
                      <span className="ml-4 text-emerald-400">Score: {cert.scorePercentage}%</span>
                    </div>
                    <div>
                      <span>ID: </span>
                      <span className="text-cyan-300 font-bold">{cert.verificationCode}</span>
                    </div>
                  </div>
                </div>

                {/* Actions Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <QrCode className="w-4 h-4 text-indigo-400" />
                    <span>Scan QR or share verification URL with employers</span>
                  </div>

                  <div className="flex gap-3">
                    <Link
                      href={`/certificates/${cert.id}`}
                      className="px-4 py-2 rounded-xl glass-pill hover:bg-white/10 text-white text-xs font-bold flex items-center gap-2"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Verify Route</span>
                    </Link>
                    <button
                      onClick={() => handleDownloadPDF(cert)}
                      className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 text-xs font-extrabold shadow-lg flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download High-Res PDF</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
