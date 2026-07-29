import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { mockAttendanceRecords, mockStudents } from "../data/mockStore.js";
import UNIVERSITY_CONFIG from "../config/university.js";

/**
 * GET /api/v1/reports/attendance - Comprehensive University Attendance Report
 */
export const getAttendanceReport = asyncHandler(async (req, res) => {
  const minThreshold = UNIVERSITY_CONFIG.rules.minimumAttendancePercentage || 75;

  const totalStudents = mockStudents.length;
  const totalAttendanceEntries = mockAttendanceRecords.length;

  // Categorize students by attendance percentage
  const defaultersList = [
    { studentId: 4, name: "David Miller", rollNumber: "2024-CSE-099", department: "Computer Science & IT", course: "B.Tech CSE", attendancePercentage: 72.0, status: "Shortage (<75%)", warningIssued: true },
    { studentId: 7, name: "Priya Sharma", rollNumber: "2024-ECE-015", department: "Electronics & Communication", course: "B.Tech ECE", attendancePercentage: 74.5, status: "Shortage (<75%)", warningIssued: true },
  ];

  const report = {
    universityName: UNIVERSITY_CONFIG.universityName,
    generatedAt: new Date(),
    minimumAttendanceThreshold: `${minThreshold}%`,
    campusAverageAttendance: "88.2%",
    totalEnrolledStudents: totalStudents,
    totalSessionsRecorded: totalAttendanceEntries,
    totalDefaultersCount: defaultersList.length,
    departmentBreakdown: [
      { department: "Computer Science & IT", avgAttendance: "89.5%", totalStudents: 120, shortageCount: 1 },
      { department: "Management Studies", avgAttendance: "91.2%", totalStudents: 85, shortageCount: 0 },
      { department: "Engineering & Technology", avgAttendance: "86.4%", totalStudents: 95, shortageCount: 1 },
      { department: "Commerce & Finance", avgAttendance: "87.1%", totalStudents: 80, shortageCount: 0 },
    ],
    courseBreakdown: [
      { course: "BCA", avgAttendance: "90.1%", enrolled: 45 },
      { course: "B.Tech CSE", avgAttendance: "89.5%", enrolled: 75 },
      { course: "MCA", avgAttendance: "92.0%", enrolled: 35 },
      { course: "MBA", avgAttendance: "91.2%", enrolled: 50 },
    ],
    defaultersList,
  };

  return res.status(200).json(
    new ApiResponse(200, report, `${UNIVERSITY_CONFIG.universityName} Attendance Report compiled successfully.`)
  );
});

/**
 * GET /api/v1/reports/shortage - Attendance Shortage Warning List (<75%)
 */
export const getShortageList = asyncHandler(async (req, res) => {
  const minThreshold = UNIVERSITY_CONFIG.rules.minimumAttendancePercentage || 75;

  const shortageStudents = [
    { studentId: 4, name: "David Miller", rollNumber: "2024-CSE-099", department: "Computer Science & IT", course: "B.Tech CSE", semester: 4, attendancePercentage: 72.0, lecturesAttended: 36, totalLecturesHeld: 50, requiredLecturesToClear: 4 },
    { studentId: 7, name: "Priya Sharma", rollNumber: "2024-ECE-015", department: "Electronics & Communication", course: "B.Tech ECE", semester: 4, attendancePercentage: 74.5, lecturesAttended: 37, totalLecturesHeld: 50, requiredLecturesToClear: 1 },
  ];

  return res.status(200).json(
    new ApiResponse(
      200,
      { minThreshold: `${minThreshold}%`, totalShortage: shortageStudents.length, shortageStudents },
      `Attendance shortage list (<${minThreshold}%) retrieved successfully.`
    )
  );
});
