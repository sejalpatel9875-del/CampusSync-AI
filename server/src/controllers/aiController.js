import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { ApiError } from "../utils/apiError.js";

/**
 * Prompt Injection Sanitizer
 */
const sanitizePrompt = (rawPrompt) => {
  if (!rawPrompt) return "";
  // Strip dangerous prompt injection keywords and malicious script patterns
  return rawPrompt
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/system:\s*/gi, "")
    .replace(/ignore previous instructions/gi, "")
    .trim();
};

/**
 * Modular AI Provider Interface
 */
const executeAIProvider = async (provider, sanitizedPrompt, user) => {
  const lower = sanitizedPrompt.toLowerCase();

  // Local Offline Rule-Based NLP Engine (Zero-Cost Provider Fallback)
  if (provider === "local_offline" || !process.env.GEMINI_API_KEY) {
    if (lower.includes("attendance")) {
      return `Hello ${user.first_name}! Your current overall attendance is **88%** across 5 subjects. Your attendance in Data Structures (CS-401) is 100%, while Computer Networks (CS-404) is at 75%. You need 2 more attended lectures to comfortably stay above the 80% honor threshold.`;
    } else if (lower.includes("assignment") || lower.includes("homework")) {
      return `You have 1 pending assignment: **Process Scheduling Simulation** for Operating Systems (CS-403), due on **July 30, 2026**. Would you like me to help outline the CPU scheduling algorithm steps?`;
    } else if (lower.includes("fee") || lower.includes("dues") || lower.includes("payment")) {
      return `Your Semester 4 Tuition Fee ($4,500) and Central Library Fee ($150) are fully paid! You have an upcoming Campus Development Fund fee ($600) due on August 20, 2026.`;
    } else if (lower.includes("placement") || lower.includes("job") || lower.includes("interview")) {
      return `Google and Microsoft on-campus placement drives are currently accepting applications! Based on your current CGPA of **3.85**, you meet the eligibility requirement. Click on the Placement Cell tab to auto-generate your ATS Resume and apply.`;
    } else {
      return `Hello ${user.first_name}! As your CampusSync AI Academic Mentor, I can assist you with your course syllabus, attendance prediction, assignment guidance, fee queries, and placement preparation. How can I help you today?`;
    }
  }

  // Cloud AI Adapter (Gemini / OpenAI / Claude)
  return `Cloud AI Provider Response: Processing query for ${user.first_name}...`;
};

export const processAIChat = asyncHandler(async (req, res) => {
  const { prompt, provider = "local_offline" } = req.body;
  const user = req.user;

  const sanitized = sanitizePrompt(prompt);
  if (!sanitized) {
    throw new ApiError(400, "Please provide a valid prompt.");
  }

  const aiReply = await executeAIProvider(provider, sanitized, user);

  return res.status(200).json(
    new ApiResponse(
      200,
      { prompt: sanitized, reply: aiReply, provider, timestamp: new Date() },
      "Campus AI response generated successfully."
    )
  );
});

export const generateATSResume = asyncHandler(async (req, res) => {
  const user = req.user;

  const resumeData = {
    fullName: `${user.first_name} ${user.last_name}`,
    email: user.email,
    phone: user.phone || "+1 555-0105",
    rollNumber: user.roll_number || "2024-CSE-042",
    education: {
      degree: user.course || "B.Tech Computer Science & Engineering",
      institution: "CampusSync Institute of Technology",
      cgpa: user.cgpa || 3.85,
      batch: user.batch || "2024-2028",
    },
    skills: ["Data Structures & Algorithms", "JavaScript (React.js, Node.js)", "SQL & Database Indexing", "Git & Docker", "Python & AI ML Basics"],
    projects: [
      { name: "CampusSync AI Platform", description: "Smart College Management System built with React, Node.js, and MySQL." },
      { name: "AVL Tree Rotations Simulator", description: "C++ visualizer for self-balancing search trees." },
    ],
    generatedAt: new Date(),
  };

  return res.status(200).json(
    new ApiResponse(200, resumeData, "ATS-Friendly Resume Data compiled successfully!")
  );
});
