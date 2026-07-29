import express from "express";
import {
  getAllStudents,
  createStudent,
  bulkImportStudents,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";
import { verifyJWT, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// All Student APIs require JWT verification
router.use(verifyJWT);

// GET /api/v1/students & POST /api/v1/students
router
  .route("/")
  .get(getAllStudents)
  .post(authorizeRoles("admin", "super_admin"), createStudent);

// POST /api/v1/students/bulk-import
router
  .route("/bulk-import")
  .post(authorizeRoles("admin", "super_admin"), bulkImportStudents);

// PUT /api/v1/students/:id & DELETE /api/v1/students/:id
router
  .route("/:id")
  .put(authorizeRoles("admin", "super_admin", "teacher"), updateStudent)
  .delete(authorizeRoles("admin", "super_admin"), deleteStudent);

export default router;
