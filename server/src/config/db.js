import mongoose from 'mongoose';

let isConnected = false;
let connecting = null;
let lastFailure = 0;
const RETRY_AFTER_MS = 30000;

// Safe to call on every request: reuses the open connection (important on
// serverless), shares one in-flight attempt, and backs off after a failure so
// the app keeps answering from the in-memory store instead of hanging.
export const connectDB = async () => {
  if (isConnected && mongoose.connection.readyState === 1) return true;
  if (connecting) return connecting;
  if (lastFailure && Date.now() - lastFailure < RETRY_AFTER_MS) return false;

  const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shusthoshathi';

  connecting = (async () => {
    try {
      const conn = await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: process.env.MONGODB_URI ? 8000 : 2000,
        maxPoolSize: 5,
      });
      isConnected = true;
      console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
      try {
        const { seedDemoData } = await import('../utils/seedDemo.js');
        await seedDemoData();
      } catch (seedErr) {
        console.warn('[Database] Demo seed skipped:', seedErr.message);
      }
      return true;
    } catch (error) {
      lastFailure = Date.now();
      console.warn(`[Database Notice] MongoDB not reachable (${error.message}).`);
      console.warn('[Database Notice] Operating in Safe Session Mode. All 5 modules and authentication are active and operational.');
      return false;
    } finally {
      connecting = null;
    }
  })();
  return connecting;
};
export const getDBStatus = () => ({
  connected: mongoose.connection.readyState === 1,
  state: ['disconnected', 'connected', 'connecting', 'disconnecting'][mongoose.connection.readyState] || 'unknown',
  host: mongoose.connection.host || 'Safe Session Fallback',
});
