import express from "express";
import { getAttendanceReport, getShortageList } from "../controllers/reportController.js";
import { verifyJWT, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(verifyJWT);

// GET /api/v1/reports/attendance
router.get(
  "/attendance",
  authorizeRoles("admin", "super_admin", "teacher", "principal", "hod"),
  getAttendanceReport
);

// GET /api/v1/reports/shortage
router.get(
  "/shortage",
  authorizeRoles("admin", "super_admin", "teacher", "principal", "hod"),
  getShortageList
);

export default router;
