import mongoose from 'mongoose';
import app from '../server/src/app.js';
import { connectDB } from '../server/src/config/db.js';
import { setMemoryMode } from '../server/src/utils/store.js';

// Reuse the MongoDB connection across warm serverless invocations.
let dbReady = null;

async function ensureDatabase() {
  if (mongoose.connection.readyState === 1) {
    setMemoryMode(false);
    return true;
  }

  if (!dbReady) {
    dbReady = connectDB()
      .then((connected) => {
        setMemoryMode(!connected);
        return connected;
      })
      .catch((error) => {
        console.error('[api] Database setup failed:', error.message);
        setMemoryMode(true);
        return false;
      });
  }

  const connected = await dbReady;
  // Let the next invocation retry after a transient failure.
  if (!connected) dbReady = null;
  return connected;
}

export default async function handler(req, res) {
  await ensureDatabase();

  // Vercel's catch-all function can receive the path without the /api prefix.
  if (!req.url.startsWith('/api')) {
    req.url = `/api${req.url.startsWith('/') ? '' : '/'}${req.url}`;
  }

  return app(req, res);
}
