import { Router } from "express";
import {
  adjustCredits,
  getDashboard,
  reviewBook,
  toggleFeatured,
  toggleSuspended,
  updateSubscription
} from "../controllers/adminController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(requireAuth, requireAdmin);
router.get("/dashboard", asyncHandler(getDashboard));
router.patch("/books/:id/review", asyncHandler(reviewBook));
router.patch("/books/:id/featured", asyncHandler(toggleFeatured));
router.patch("/users/:userId/suspended", asyncHandler(toggleSuspended));
router.post("/users/:userId/credits", asyncHandler(adjustCredits));
router.patch("/subscriptions/:userId", asyncHandler(updateSubscription));

export default router;
