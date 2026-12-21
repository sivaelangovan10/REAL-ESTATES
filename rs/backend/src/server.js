import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

const port = process.env.PORT || 5000;
try {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing from .env');
  await connectDB();
  app.listen(port, () => console.log(`Real Estates API listening on http://localhost:${port}`));
} catch (error) {
  console.error('Server startup failed:', error.message);
  process.exit(1);
}
