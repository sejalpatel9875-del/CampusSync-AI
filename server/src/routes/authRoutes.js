import { Router } from "express";
import {
  loginUser,
  registerUser,
  refreshAccessToken,
  getCurrentUser,
  logoutUser,
  getAllUsers,
} from "../controllers/authController.js";
import { verifyJWT, authorizeRoles } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/login", loginUser);
router.post("/register", registerUser);
router.post("/refresh-token", refreshAccessToken);
router.post("/logout", verifyJWT, logoutUser);
router.get("/me", verifyJWT, getCurrentUser);
router.get("/users", verifyJWT, authorizeRoles("super_admin", "principal", "hod"), getAllUsers);

export default router;
