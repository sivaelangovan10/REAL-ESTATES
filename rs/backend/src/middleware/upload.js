import multer from 'multer';

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB per image
export const MAX_IMAGE_COUNT = 10;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_SIZE, files: MAX_IMAGE_COUNT },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_TYPES.includes(file.mimetype)) return cb(null, true);
    const err = new Error('Only JPG, PNG and WEBP images are allowed.');
    err.statusCode = 400;
    cb(err);
  },
});

export default upload;
