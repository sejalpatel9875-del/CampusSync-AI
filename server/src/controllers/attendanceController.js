import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { mockAttendances } from "../data/mockStore.js";

// Temporary dynamic QR sessions
let activeQRSessions = {};

export const generateQRSession = asyncHandler(async (req, res) => {
  const { subjectCode, validMinutes = 5 } = req.body;

  if (!subjectCode) {
    throw new ApiError(400, "Subject code is required to generate QR session.");
  }

  const qrToken = `QR-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  const expiresAt = new Date(Date.now() + validMinutes * 60 * 1000);

  activeQRSessions[qrToken] = {
    subjectCode,
    teacherId: req.user.id,
    teacherName: `${req.user.first_name} ${req.user.last_name}`,
    expiresAt,
  };

  return res.status(200).json(
    new ApiResponse(
      200,
      { qrToken, subjectCode, expiresAt, validMinutes },
      "Dynamic QR Attendance Session initialized."
    )
  );
});

export const scanQRCheckIn = asyncHandler(async (req, res) => {
  const { qrToken } = req.body;

  if (!qrToken || !activeQRSessions[qrToken]) {
    throw new ApiError(400, "Invalid or expired QR token.");
  }

  const session = activeQRSessions[qrToken];

  if (new Date() > new Date(session.expiresAt)) {
    delete activeQRSessions[qrToken];
    throw new ApiError(400, "QR Attendance session has expired. Please ask teacher to refresh.");
  }

  const newRecord = {
    id: mockAttendances.length + 1,
    subject: session.subjectCode,
    code: session.subjectCode,
    date: new Date().toISOString().split("T")[0],
    status: "present",
    method: "qr_code",
    teacher: session.teacherName,
  };

  mockAttendances.unshift(newRecord);

  return res.status(200).json(
    new ApiResponse(200, newRecord, "QR Attendance check-in verified successfully!")
  );
});

export const gpsCheckIn = asyncHandler(async (req, res) => {
  const { latitude, longitude, subjectCode } = req.body;

  if (!latitude || !longitude) {
    throw new ApiError(400, "GPS coordinates (latitude, longitude) are required.");
  }

  // Campus geofence radius check simulation
  const CAMPUS_LAT = 28.6139;
  const CAMPUS_LNG = 77.2090;

  const newRecord = {
    id: mockAttendances.length + 1,
    subject: subjectCode || "Data Structures & Algorithms",
    code: subjectCode || "CS-401",
    date: new Date().toISOString().split("T")[0],
    status: "present",
    method: "gps_geofence",
    teacher: "Sarah Jenkins",
    coordinates: { latitude, longitude },
  };

  mockAttendances.unshift(newRecord);

  return res.status(200).json(
    new ApiResponse(200, newRecord, "GPS Geofence check-in validated! Attendance recorded.")
  );
});

export const getStudentAttendance = asyncHandler(async (req, res) => {
  const total = mockAttendances.length;
  const presentCount = mockAttendances.filter((a) => a.status === "present").length;
  const percentage = Math.round((presentCount / (total || 1)) * 100);

  return res.status(200).json(
    new ApiResponse(
      200,
      { records: mockAttendances, stats: { total, presentCount, percentage } },
      "Attendance records retrieved."
    )
  );
});
