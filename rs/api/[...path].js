import app from '../backend/src/app.js';
import { connectDB } from '../backend/src/config/db.js';

export default async function handler(req, res) {
  try {
    await connectDB();
    return app(req, res);
  } catch (error) {
    console.error('Vercel API initialization failed:', error.message);
    return res.status(500).json({
      success: false,
      message: 'The API could not connect to its database. Check the server environment configuration.',
    });
  }
}
