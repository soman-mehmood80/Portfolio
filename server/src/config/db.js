import mongoose from 'mongoose';

export async function connectDB() {
  // Serverless platforms keep the process warm; reuse an existing connection.
  if (mongoose.connection.readyState === 1) return true;

  const uri = process.env.MONGO_URI?.trim();

  if (!uri) {
    console.warn('[db] MONGO_URI is empty → running in DEMO MODE (in-memory data).');
    return false;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
      retryWrites: true,
    });
    console.log(`[db] MongoDB connected → ${mongoose.connection.host}`);
    return true;
  } catch (error) {
    console.error('[db] Connection failed:', error.message);
    console.warn('[db] Falling back to DEMO MODE (in-memory data).');
    return false;
  }
}
