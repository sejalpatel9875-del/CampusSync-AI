import apiClient from "./apiClient.js";

// Authentication APIs
export const loginUser = async (email, password) => {
  return apiClient.post("/auth/login", { email, password });
};

export const registerUser = async (userData) => {
  return apiClient.post("/auth/register", userData);
};

// Student Management APIs
export const getStudents = async () => {
  return apiClient.get("/students");
};

export const createStudent = async (studentData) => {
  return apiClient.post("/students", studentData);
};

export const updateStudent = async (id, studentData) => {
  return apiClient.put(`/students/${id}`, studentData);
};

export const deleteStudent = async (id) => {
  return apiClient.delete(`/students/${id}`);
};

// Attendance APIs
export const generateQRSession = async (courseId) => {
  return apiClient.post("/attendance/generate", { courseId });
};

export const scanQRAttendance = async (token, location) => {
  return apiClient.post("/attendance/scan", { token, location });
};

export const getStudentAttendance = async (studentId) => {
  return apiClient.get(`/attendance/student/${studentId}`);
};

// Reports APIs
export const getAttendanceReport = async () => {
  return apiClient.get("/reports/attendance");
};
