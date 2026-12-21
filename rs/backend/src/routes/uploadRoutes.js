import express from 'express';
import upload, { MAX_IMAGE_COUNT } from '../middleware/upload.js';
import cloudinary, { UPLOAD_FOLDER, cloudinaryReady } from '../config/cloudinary.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { asyncHandler } from '../utils/http.js';

const router = express.Router();

function uploadBuffer(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: UPLOAD_FOLDER,
        resource_type: 'image',
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
        // Cap huge originals and let Cloudinary pick efficient quality/format
        transformation: [{ width: 2000, height: 2000, crop: 'limit', quality: 'auto', fetch_format: 'auto' }],
      },
      (error, result) => (error ? reject(error) : resolve(result)),
    );
    stream.end(buffer);
  });
}

router.post(
  '/property-image',
  protect,
  adminOnly,
  upload.array('images', MAX_IMAGE_COUNT),
  asyncHandler(async (req, res) => {
    if (!cloudinaryReady()) {
      return res.status(500).json({ success: false, message: 'Image storage is not configured on the server.' });
    }
    if (!req.files?.length) {
      return res.status(400).json({ success: false, message: 'Please select at least one image to upload.' });
    }
    const results = await Promise.all(req.files.map((file) => uploadBuffer(file.buffer)));
    res.status(200).json({ success: true, images: results.map((r) => r.secure_url) });
  }),
);

export default router;
