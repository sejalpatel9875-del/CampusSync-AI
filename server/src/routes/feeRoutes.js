import { Router } from "express";
import { getStudentFees, simulateFeePayment } from "../controllers/feeController.js";
import { verifyJWT } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/my-fees", verifyJWT, getStudentFees);
router.post("/pay", verifyJWT, simulateFeePayment);

export default router;
