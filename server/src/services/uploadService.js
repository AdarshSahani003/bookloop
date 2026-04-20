import fs from "fs";
import path from "path";
import multer from "multer";
import env from "../config/env.js";

const uploadsRoot = path.resolve(process.cwd(), "server", env.uploadDir);

if (!fs.existsSync(uploadsRoot)) {
  fs.mkdirSync(uploadsRoot, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsRoot);
  },
  filename: (_req, file, cb) => {
    const safeName = `${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`;
    cb(null, safeName);
  }
});

export const upload = multer({ storage });

export function toPublicUploadUrl(req, filename) {
  return `${req.protocol}://${req.get("host")}/uploads/${filename}`;
}
