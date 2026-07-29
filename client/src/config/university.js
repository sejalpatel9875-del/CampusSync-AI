/**
 * Frontend University Branding Configuration
 * Dynamically customizes Login Page, Header Navbar, Dashboard Titles & PDF Report Headers.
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
  
  // Theme Palette
  theme: {
    primaryColor: "#3b82f6",     // Blue
    secondaryColor: "#6366f1",   // Indigo
    accentColor: "#10b981",      // Emerald
    dangerColor: "#ef4444",      // Red
    darkCanvas: "#0b0f19",
    cardBg: "rgba(17, 24, 39, 0.75)",
  },

  // Governance Thresholds
  rules: {
    minimumAttendancePercentage: 75,
    warningAttendancePercentage: 80,
    allowLateEntryGraceMinutes: 15,
  }
};

export default UNIVERSITY_CONFIG;
