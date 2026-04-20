import { Router } from "express";
import {
  createBorrowRequest,
  listBorrowRequests,
  respondToBorrowRequest
} from "../controllers/borrowRequestController.js";
import { requireActiveUser, requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(requireAuth);
router.get("/", asyncHandler(listBorrowRequests));
router.post("/", requireActiveUser, asyncHandler(createBorrowRequest));
router.patch("/:id/respond", requireActiveUser, asyncHandler(respondToBorrowRequest));

export default router;
