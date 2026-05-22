import { createDiskUpload } from "../../lib/upload/upload.factory";
import { UPLOAD_DIRS } from "../../lib/upload/upload.config";

export const topupUpload = createDiskUpload(UPLOAD_DIRS.topup);
