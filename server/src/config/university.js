/**
 * University Branding & Governance Configuration
 * Enables flexible customization for any university client without changing core source code.
 */
export const UNIVERSITY_CONFIG = {
  universityName: "Central State University",
  shortCode: "CSU",
  tagline: "Excellence in Higher Education & Technological Innovation",
  logo: "/assets/university-logo.svg",
  website: "https://www.campussync.edu",
  address: "100 University Boulevard, Tech Campus, Building A",
  contactEmail: "support@campussync.edu",
  contactPhone: "+1 (800) 555-UNIV",
  
  // Theme Branding Colors (Vanilla CSS & HSL Tokens)
  theme: {
    primaryColor: "#3b82f6",     // Vibrant Blue
    secondaryColor: "#6366f1",   // Indigo
    accentColor: "#10b981",      // Emerald Green
    dangerColor: "#ef4444",      // Ruby Red
    darkCanvas: "#0b0f19",       // Deep Obsidian Glassmorphism
    cardBg: "rgba(17, 24, 39, 0.75)",
  },

  // Academic Rules & Governance Settings
  rules: {
    minimumAttendancePercentage: 75, // Default 75% threshold
    warningAttendancePercentage: 80, // 80% warning threshold
    allowLateEntryGraceMinutes: 15,  // 15-minute grace period
    attendanceSessionDurationMinutes: 60,
    workingDaysPerWeek: 5,
  },

  // Enabled Subsystems & Portal Features
  features: {
    enableQRAttendance: true,
    enableGPSGeofence: true,
    enableAIChatbot: true,
    enableATSResumeGenerator: true,
    enableCertificateQRVerification: true,
    enableBulkCSVImport: true,
  }
};

export default UNIVERSITY_CONFIG;
