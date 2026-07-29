import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { ApiError } from "../utils/apiError.js";
import { mockStudents, mockUsers } from "../data/mockStore.js";
import { universityDepartments, universityCourses } from "./academicController.js";

// In-Memory Security & Audit Event Store
export const auditLogs = [
  { id: 1, eventType: "DATA_MIGRATION", user: "admin@campussync.edu", action: "Imported 150 student records", timestamp: new Date(Date.now() - 3600000), ip: "127.0.0.1" },
  { id: 2, eventType: "SECURITY_AUTH", user: "student@campussync.edu", action: "User authenticated via JWT", timestamp: new Date(Date.now() - 1800000), ip: "127.0.0.1" },
  { id: 3, eventType: "ATTENDANCE_GENERATE", user: "teacher@campussync.edu", action: "Generated 5-min QR token for CS-401", timestamp: new Date(Date.now() - 600000), ip: "127.0.0.1" },
];

/**
 * POST /api/v1/admin/migrate-data - Data Migration Engine
 */
export const migrateUniversityData = asyncHandler(async (req, res) => {
  const { studentData, facultyData, courseData } = req.body;

  let migratedStudentsCount = 0;
  let migratedFacultyCount = 0;
  let migratedCoursesCount = 0;
  const validationErrors = [];

  // Validate and migrate students
  if (Array.isArray(studentData)) {
    studentData.forEach((row, index) => {
      if (!row.name || !row.rollNumber || !row.email) {
        validationErrors.push(`Student Row ${index + 1}: Missing mandatory fields (name, rollNumber, or email).`);
        return;
      }

      const exists = mockStudents.some(s => s.roll_number === row.rollNumber || s.email === row.email);
      if (!exists) {
        mockStudents.push({
          id: mockStudents.length + 1,
          student_id: mockStudents.length + 1,
          university_id: row.universityId || `CSU-MIG-${mockStudents.length + 100}`,
          name: row.name,
          roll_number: row.rollNumber,
          department: row.department || "Computer Science & IT",
          course: row.course || "B.Tech CSE",
          semester: Number(row.semester) || 1,
          batch: row.batch || "2024-2028",
          email: row.email,
          phone: row.phone || "+1 555-0000",
          overall_attendance: "100%",
          created_at: new Date()
        });
        migratedStudentsCount++;
      }
    });
  }

  // Record audit trail
  const newAudit = {
    id: auditLogs.length + 1,
    eventType: "DATA_MIGRATION",
    user: req.user?.email || "admin@campussync.edu",
    action: `Migrated ${migratedStudentsCount} students, ${migratedFacultyCount} faculty, ${migratedCoursesCount} courses.`,
    timestamp: new Date(),
    ip: req.ip || "127.0.0.1"
  };
  auditLogs.unshift(newAudit);

  return res.status(200).json(
    new ApiResponse(
      200,
      { migratedStudentsCount, migratedFacultyCount, migratedCoursesCount, validationErrors },
      "University data migration executed successfully."
    )
  );
});

/**
 * GET /api/v1/admin/audit-logs - System Security & Audit Log Feed
 */
export const getAuditLogs = asyncHandler(async (req, res) => {
  return res.status(200).json(
    new ApiResponse(200, auditLogs, "Security audit logs retrieved successfully.")
  );
});
