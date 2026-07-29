import express from "express";
import {
  getAssignments,
  submitAssignment,
  getNotices,
  getDepartments,
  createDepartment,
  getCourses,
  createCourse,
  getSemesters,
} from "../controllers/academicController.js";
import { verifyJWT, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(verifyJWT);

// Academic Structure Endpoints
router.route("/departments").get(getDepartments).post(authorizeRoles("admin", "super_admin"), createDepartment);
router.route("/courses").get(getCourses).post(authorizeRoles("admin", "super_admin"), createCourse);
router.route("/semesters").get(getSemesters);

// Assignments & Notices
router.get("/assignments", getAssignments);
router.post("/assignments/submit", submitAssignment);
router.get("/notices", getNotices);

export default router;
