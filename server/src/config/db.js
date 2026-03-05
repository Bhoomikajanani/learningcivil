import mongoose from 'mongoose';

let memoryServer;

const connectWithUri = async (uri) => {
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000
  });
};

const startInMemoryMongo = async () => {
  const { MongoMemoryServer } = await import('mongodb-memory-server');
  memoryServer = await MongoMemoryServer.create();
  const uri = memoryServer.getUri();
  await connectWithUri(uri);
  console.log('MongoDB connected (in-memory fallback)');
};

export const connectDB = async () => {
  const useInMemoryDb = process.env.USE_IN_MEMORY_DB === 'true';
  const allowFallback = process.env.MONGO_FALLBACK_TO_MEMORY !== 'false';
  const mongoUri = process.env.MONGO_URI;

  if (useInMemoryDb) {
    await startInMemoryMongo();
    return;
  }

  if (!mongoUri && allowFallback && process.env.NODE_ENV !== 'production') {
    console.warn('MONGO_URI is not set. Starting in-memory MongoDB for local development.');
    await startInMemoryMongo();
    return;
  }

  if (!mongoUri) {
    throw new Error('MONGO_URI is not defined and in-memory fallback is disabled');
  }

  try {
    await connectWithUri(mongoUri);
    console.log('MongoDB connected');
  } catch (error) {
    if (allowFallback && process.env.NODE_ENV !== 'production') {
      console.warn(`MongoDB connection failed (${error.message}). Starting in-memory fallback...`);
      await startInMemoryMongo();
      return;
    }

    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

export const disconnectDB = async () => {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
  }
};

