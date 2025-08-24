import mongoose from 'mongoose';

export async function connectMongo(uri: string) {
  if (!uri) throw new Error('MONGO_URL env var is required');
  await mongoose.connect(uri, {
    // You can add options here if needed
  });
  mongoose.connection.on('connected', () => {
    console.log('🗄️  Mongo connected');
  });
  mongoose.connection.on('error', (err) => {
    console.error('Mongo connection error:', err);
  });
}
