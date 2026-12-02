import './config/env.js';
import app from './app.js';
import { connectDB } from './config/db.js';
import { setMemoryMode } from './utils/store.js';

const PORT = Number(process.env.PORT) || 5000;

const connected = await connectDB();
setMemoryMode(!connected);

app.listen(PORT, () => {
  console.log(`\n  🚀 Portfolio API running at http://localhost:${PORT}/api`);
  console.log(`  📊 Data mode: ${connected ? 'MongoDB' : 'demo (in-memory)'}`);
  console.log('  Press Ctrl+C to stop.\n');
});
