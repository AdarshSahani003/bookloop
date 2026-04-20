import { toPublicUploadUrl } from "../services/uploadService.js";

export async function uploadImages(req, res) {
  const files = req.files || [];
  const urls = files.map((file) => toPublicUploadUrl(req, file.filename));
  res.status(201).json({ urls });
}
