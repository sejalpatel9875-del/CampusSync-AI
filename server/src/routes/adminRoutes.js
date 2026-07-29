import express from "express";
import { migrateUniversityData, getAuditLogs } from "../controllers/adminController.js";
import { verifyJWT, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(verifyJWT);

// POST /api/v1/admin/migrate-data
router.post(
  "/migrate-data",
  authorizeRoles("admin", "super_admin"),
  migrateUniversityData
);

// GET /api/v1/admin/audit-logs
router.get(
  "/audit-logs",
  authorizeRoles("admin", "super_admin", "qa_auditor"),
  getAuditLogs
);

export default router;
