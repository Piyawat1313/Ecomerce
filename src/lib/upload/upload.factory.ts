import { mkdirSync } from "node:fs";
import multer, { Options } from "multer";
import path from "node:path";
import { UPLOAD_CONFIG } from "./upload.config";

export const imageFileFilter: Options["fileFilter"] = (req, file, cb) => {
  if (file.mimetype.startsWith(UPLOAD_CONFIG.allowedMimePrefix)) {
    cb(null, true);
  } else {
    const err: any = new Error("Only image files allowed");
    err.statusCode = 400;
    cb(err);
  }
};

export function ensureUploadDir(dir: string) {
  mkdirSync(dir, { recursive: true });
}

function uuidFilename(originalname: string) {
  const ext = path.extname(originalname);
  return crypto.randomUUID() + ext;
}

export function createDiskUpload(folder: string) {
  ensureUploadDir(folder);

  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, folder),
    filename: (_req, file, cb) => cb(null, uuidFilename(file.originalname)),
  });

  return multer({
    storage,
    fileFilter: imageFileFilter,
    limits: { fileSize: UPLOAD_CONFIG.maxFileSize },
  });
}

export function createMemoryUpload() {
  return multer({
    storage: multer.memoryStorage(),
    fileFilter: imageFileFilter,
    limits: { fileSize: UPLOAD_CONFIG.maxFileSize },
  });
}
