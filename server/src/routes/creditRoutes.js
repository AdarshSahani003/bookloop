import { Router } from "express";
import { getTransactions } from "../controllers/creditController.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get("/transactions", requireAuth, asyncHandler(getTransactions));

export default router;
