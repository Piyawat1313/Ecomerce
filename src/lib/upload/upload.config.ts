export const UPLOAD_CONFIG = {
  maxFileSize: 2 * 1024 * 1024,
  allowedMimePrefix: "image/",
} as const;

export const UPLOAD_DIRS = {
  avatars: "uploads/avatars",
  topup: "uploads/topup",
  products: "uploads/products",
} as const;
