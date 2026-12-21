import multer from 'multer';

export function notFound(req, res, next) {
  res.status(404);
  next(new Error(`Route not found: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(err, req, res, _next) {
  let status = res.statusCode && res.statusCode !== 200 ? res.statusCode : err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let errors = err.errors;

  if (err instanceof multer.MulterError) {
    status = 400;
    const map = {
      LIMIT_FILE_SIZE: 'Each image must be 5 MB or smaller.',
      LIMIT_FILE_COUNT: 'You can upload a maximum of 10 images at once.',
      LIMIT_UNEXPECTED_FILE: 'Unexpected file field. Use the "images" field.',
    };
    message = map[err.code] || message;
  } else if (err.name === 'ValidationError' && err.errors) {
    status = 400;
    errors = Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v.message]));
    message = 'Please check the highlighted fields.';
  } else if (err.name === 'CastError') {
    status = 400;
    message = `Invalid ${err.path}.`;
  } else if (err.code === 11000) {
    status = 409;
    message = 'A record with the same unique value already exists.';
  } else if (err.http_code) {
    // Cloudinary errors
    status = err.http_code >= 400 && err.http_code < 600 ? err.http_code : 502;
  }

  if (process.env.NODE_ENV !== 'production') console.error(err);
  else if (status >= 500) message = 'Internal server error';

  res.status(status).json({ success: false, message, ...(errors ? { errors } : {}) });
}
