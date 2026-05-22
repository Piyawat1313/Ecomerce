import { NextFunction, Request, Response } from "express";
import fs from "fs";
import path from "path";
import sharp from "sharp";
import { createMemoryUpload } from "../../lib/upload/upload.factory";
import { UPLOAD_DIRS } from "../../lib/upload/upload.config";

export const avatarsUpload = createMemoryUpload();

const uploadPath = UPLOAD_DIRS.avatars;
const uploadPath32x32 = path.join(uploadPath, "32x32");
const uploadPath256x256 = path.join(uploadPath, "256x256");

for (const dir of [uploadPath, uploadPath32x32, uploadPath256x256]) {
  fs.mkdirSync(dir, { recursive: true });
}

export const resizeAvatar = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.file) {
      return next();
    }

    const filename = crypto.randomUUID() + ".png";
    const filePath32 = path.join(uploadPath32x32, filename);
    const filePath256 = path.join(uploadPath256x256, filename);

    await sharp(req.file.buffer).resize(32, 32).png().toFile(filePath32);
    await sharp(req.file.buffer).resize(256, 256).png().toFile(filePath256);

    res.locals.avatarPath = filename;
    next();
  } catch (error) {
    next(error);
  }
};
