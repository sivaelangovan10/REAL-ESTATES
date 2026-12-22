import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

const port = process.env.PORT;

try {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is missing');
  }

  if (!port || !/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535) {
    throw new Error(`Invalid PORT value: ${port}`);
  }

  await connectDB();

  app.listen(Number(port), '0.0.0.0', () => {
    console.log(`API listening on port ${port}`);
  });

} catch (error) {
  console.error('Server startup failed:', error.message);
  process.exit(1);
}