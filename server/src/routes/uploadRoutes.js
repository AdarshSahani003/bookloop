import { Router } from "express";
import { uploadImages } from "../controllers/uploadController.js";
import { requireActiveUser, requireAuth } from "../middleware/auth.js";
import { upload } from "../services/uploadService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.post("/", requireAuth, requireActiveUser, upload.array("images", 5), asyncHandler(uploadImages));

export default router;
