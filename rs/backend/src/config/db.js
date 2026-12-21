import mongoose from 'mongoose';

let connectionPromise;

export async function connectDB() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is missing from .env');
  if (mongoose.connection.readyState === 1) return;

  // Reuse an in-flight connection, but reconnect if a serverless instance was disconnected.
  if (!connectionPromise || mongoose.connection.readyState === 0) {
    connectionPromise = mongoose.connect(process.env.MONGODB_URI).catch((error) => {
      connectionPromise = undefined;
      throw error;
    });
  }

  await connectionPromise;
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}
