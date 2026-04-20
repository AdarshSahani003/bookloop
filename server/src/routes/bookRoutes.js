import { Router } from "express";
import {
  createBook,
  getBook,
  getShelf,
  listBooks
} from "../controllers/bookController.js";
import { requireActiveUser, requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(listBooks));
router.get("/shelf/me", requireAuth, asyncHandler(getShelf));
router.get("/:id", asyncHandler(getBook));
router.post("/", requireAuth, requireActiveUser, asyncHandler(createBook));

export default router;
