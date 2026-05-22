import { createDiskUpload } from "../../../lib/upload/upload.factory";
import { UPLOAD_DIRS } from "../../../lib/upload/upload.config";

export const productUpload = createDiskUpload(UPLOAD_DIRS.products);
