import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import app from './app.js';
import { connectDB, disconnectDB } from './config/db.js';
import { seedOnStartup } from './seed/seedOnStartup.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const port = Number(process.env.PORT || 5000);

await connectDB();

const shouldSeedOnStart =
  process.env.AUTO_SEED_ON_START === 'true' ||
  (process.env.AUTO_SEED_ON_START !== 'false' && process.env.USE_IN_MEMORY_DB === 'true');

if (process.env.NODE_ENV !== 'production' && shouldSeedOnStart) {
  await seedOnStartup();
}

const server = app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

server.on('error', async (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Stop the existing process or change PORT in server/.env.`);
  } else {
    console.error('Server startup error:', error.message);
  }
  await disconnectDB();
  process.exit(1);
});

const shutdown = async (signal) => {
  console.log(`Received ${signal}. Shutting down gracefully...`);
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));


