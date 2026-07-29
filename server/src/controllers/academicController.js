import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { ApiError } from "../utils/apiError.js";
import { mockAssignments, mockNotices } from "../data/mockStore.js";

// University Academic Structure Store
export const universityDepartments = [
  { id: 1, code: "CS-IT", name: "Computer Science & IT", head: "Dr. Sarah Jenkins", coursesCount: 4 },
  { id: 2, code: "MGMT", name: "Management Studies", head: "Prof. Robert Vance", coursesCount: 2 },
  { id: 3, code: "ENGG", name: "Engineering & Technology", head: "Dr. Alan Turing", coursesCount: 5 },
  { id: 4, code: "COMM", name: "Commerce & Finance", head: "Dr. Elena Rostova", coursesCount: 3 },
];

export const universityCourses = [
  { id: 1, code: "BCA", name: "Bachelor of Computer Applications", department: "Computer Science & IT", durationYears: 3, totalSemesters: 6 },
  { id: 2, code: "B.Tech", name: "Bachelor of Technology (CSE)", department: "Computer Science & IT", durationYears: 4, totalSemesters: 8 },
  { id: 3, code: "MCA", name: "Master of Computer Applications", department: "Computer Science & IT", durationYears: 2, totalSemesters: 4 },
  { id: 4, code: "MBA", name: "Master of Business Administration", department: "Management Studies", durationYears: 2, totalSemesters: 4 },
];

export const getDepartments = asyncHandler(async (req, res) => {
  return res.status(200).json(new ApiResponse(200, universityDepartments, "Departments list retrieved."));
});

export const createDepartment = asyncHandler(async (req, res) => {
  const { code, name, head } = req.body;
  if (!code || !name) {
    throw new ApiError(400, "Department Code and Name are required.");
  }
  const newDept = { id: universityDepartments.length + 1, code, name, head: head || "N/A", coursesCount: 0 };
  universityDepartments.push(newDept);
  return res.status(201).json(new ApiResponse(201, newDept, "Department created successfully."));
});

export const getCourses = asyncHandler(async (req, res) => {
  return res.status(200).json(new ApiResponse(200, universityCourses, "Courses list retrieved."));
});

export const createCourse = asyncHandler(async (req, res) => {
  const { code, name, department, totalSemesters } = req.body;
  if (!code || !name) {
    throw new ApiError(400, "Course Code and Name are required.");
  }
  const newCourse = { id: universityCourses.length + 1, code, name, department: department || "Computer Science & IT", durationYears: 3, totalSemesters: Number(totalSemesters) || 6 };
  universityCourses.push(newCourse);
  return res.status(201).json(new ApiResponse(201, newCourse, "Course created successfully."));
});

export const getSemesters = asyncHandler(async (req, res) => {
  const semesters = [
    { id: 1, name: "Semester 1", term: "Fall" },
    { id: 2, name: "Semester 2", term: "Spring" },
    { id: 3, name: "Semester 3", term: "Fall" },
    { id: 4, name: "Semester 4", term: "Spring" },
    { id: 5, name: "Semester 5", term: "Fall" },
    { id: 6, name: "Semester 6", term: "Spring" },
  ];
  return res.status(200).json(new ApiResponse(200, semesters, "Semesters list retrieved."));
});

export const getAssignments = asyncHandler(async (req, res) => {
  return res.status(200).json(new ApiResponse(200, mockAssignments, "Assignments retrieved successfully."));
});

export const submitAssignment = asyncHandler(async (req, res) => {
  const { assignmentId } = req.body;
  const item = mockAssignments.find((a) => a.id === parseInt(assignmentId, 10));
  if (item) {
    item.status = "submitted";
  }
  return res.status(200).json(
    new ApiResponse(200, { assignmentId, status: "submitted", submittedAt: new Date() }, "Assignment submitted!")
  );
});

export const getNotices = asyncHandler(async (req, res) => {
  return res.status(200).json(new ApiResponse(200, mockNotices, "Campus notices retrieved successfully."));
});
