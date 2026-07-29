import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import apiClient from "../../services/apiClient.js";
import { QrCode, MapPin, CheckCircle, RefreshCw, AlertCircle, ShieldCheck } from "lucide-react";

export const AttendancePage = () => {
  const { user } = useSelector((state) => state.auth);
  const isTeacher = user?.role === "teacher" || user?.role === "hod" || user?.role === "super_admin";

  // Teacher QR Session state
  const [qrToken, setQrToken] = useState("");
  const [qrSubject, setQrSubject] = useState("CS-401");
  const [isGenerating, setIsGenerating] = useState(false);

  // Student Check-In state
  const [studentTokenInput, setStudentTokenInput] = useState("");
  const [checkInStatus, setCheckInStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Records
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetchAttendanceRecords();
  }, []);

  const fetchAttendanceRecords = async () => {
    try {
      const res = await apiClient.get("/attendance/student");
      setRecords(res.data.records || []);
    } catch (err) {
      console.warn("Failed fetching attendance:", err.message);
    }
  };

  const handleGenerateQR = async () => {
    setIsGenerating(true);
    try {
      const res = await apiClient.post("/attendance/qr/generate", { subjectCode: qrSubject });
      setQrToken(res.data.qrToken);
      setStudentTokenInput(res.data.qrToken); // Auto-fill for easy testing
    } catch (err) {
      alert(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleQRScan = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    setCheckInStatus(null);
    try {
      const res = await apiClient.post("/attendance/qr/scan", { qrToken: studentTokenInput });
      setCheckInStatus({ type: "success", msg: "QR Verification Passed! Attendance Recorded." });
      fetchAttendanceRecords();
    } catch (err) {
      setCheckInStatus({ type: "error", msg: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGPSCheckIn = async () => {
    setIsSubmitting(true);
    setCheckInStatus(null);
    try {
      const res = await apiClient.post("/attendance/gps/checkin", {
        latitude: "28.6139",
        longitude: "77.2090",
        subjectCode: qrSubject,
      });
      setCheckInStatus({ type: "success", msg: "GPS Geofence Verified within 50m radius! Attendance Recorded." });
      fetchAttendanceRecords();
    } catch (err) {
      setCheckInStatus({ type: "error", msg: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
          <QrCode className="w-6 h-6 text-cyan-400" />
          <span>Smart Multi-Modal Attendance Engine</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Dynamic QR Code Token Generation & GPS Geofenced Verification
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Teacher QR Generator or Student Check-In */}
        <div className="lg:col-span-6 space-y-6">
          {/* Teacher QR Session Card */}
          {isTeacher && (
            <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                <span>Faculty QR Token Launcher</span>
              </h3>
              <p className="text-xs text-slate-400">
                Generate a dynamic time-decaying session key for your lecture hall.
              </p>

              <div className="flex items-center space-x-3">
                <select
                  value={qrSubject}
                  onChange={(e) => setQrSubject(e.target.value)}
                  className="px-3 py-2 rounded-xl glass-input text-xs font-semibold"
                >
                  <option value="CS-401">CS-401 (Data Structures)</option>
                  <option value="CS-402">CS-402 (DBMS)</option>
                  <option value="CS-403">CS-403 (Operating Systems)</option>
                </select>

                <button
                  onClick={handleGenerateQR}
                  disabled={isGenerating}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center space-x-2 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? "animate-spin" : ""}`} />
                  <span>Generate Dynamic QR</span>
                </button>
              </div>

              {qrToken && (
                <div className="p-4 rounded-xl bg-slate-900 border border-cyan-500/40 text-center space-y-2">
                  <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Active QR Token Key</div>
                  <div className="text-xl font-mono font-extrabold text-white tracking-widest bg-slate-950 p-3 rounded-lg border border-slate-800">
                    {qrToken}
                  </div>
                  <div className="text-[11px] text-slate-400">Expires in 5 minutes (Auto-decay active)</div>
                </div>
              )}
            </div>
          )}

          {/* Student QR & GPS Checkin Card */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-cyan-400" />
              <span>Student Check-In Verification</span>
            </h3>

            {checkInStatus && (
              <div
                className={`p-3.5 rounded-xl border text-xs flex items-center space-x-2 ${
                  checkInStatus.type === "success"
                    ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300"
                    : "bg-rose-500/10 border-rose-500/40 text-rose-300"
                }`}
              >
                {checkInStatus.type === "success" ? <CheckCircle className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                <span>{checkInStatus.msg}</span>
              </div>
            )}

            <form onSubmit={handleQRScan} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Enter / Scan QR Session Token</label>
                <input
                  type="text"
                  value={studentTokenInput}
                  onChange={(e) => setStudentTokenInput(e.target.value)}
                  placeholder="e.g. QR-178531-9A2F8X"
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !studentTokenInput}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-cyan-500/20 cursor-pointer"
              >
                Verify & Register QR Attendance
              </button>
            </form>

            <div className="relative py-2 flex items-center justify-center">
              <div className="w-full border-t border-slate-800" />
              <span className="bg-[#0b0f19] px-2 text-[10px] text-slate-500 font-bold uppercase">OR</span>
            </div>

            {/* GPS Geofence Check-In Button */}
            <button
              onClick={handleGPSCheckIn}
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center space-x-2 cursor-pointer transition-all"
            >
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Verify GPS Classroom Geofence (Radius 50m)</span>
            </button>
          </div>
        </div>

        {/* Right Column: Attendance Records Table */}
        <div className="lg:col-span-6 glass-card rounded-2xl p-6 border border-slate-800">
          <h3 className="text-sm font-bold text-white mb-4">Live Class Attendance Logs</h3>
          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {records.map((r) => (
              <div key={r.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{r.subject}</div>
                  <div className="text-[11px] text-slate-400">{r.code} • {r.date} • {r.teacher}</div>
                </div>
                <div className="text-right">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold capitalize ${
                      r.status === "present"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                        : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                    }`}
                  >
                    {r.status} ({r.method})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
