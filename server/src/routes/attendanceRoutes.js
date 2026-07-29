import { Router } from "express";
import {
  generateQRSession,
  scanQRCheckIn,
  gpsCheckIn,
  getStudentAttendance,
} from "../controllers/attendanceController.js";
import { verifyJWT, authorizeRoles } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/qr/generate", verifyJWT, authorizeRoles("teacher", "hod", "super_admin"), generateQRSession);
router.post("/qr/scan", verifyJWT, authorizeRoles("student"), scanQRCheckIn);
router.post("/gps/checkin", verifyJWT, authorizeRoles("student"), gpsCheckIn);
router.get("/student", verifyJWT, getStudentAttendance);

export default router;
