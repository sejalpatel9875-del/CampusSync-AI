import { Router } from "express";
import { processAIChat, generateATSResume } from "../controllers/aiController.js";
import { verifyJWT } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/chat", verifyJWT, processAIChat);
router.get("/resume", verifyJWT, generateATSResume);

export default router;
