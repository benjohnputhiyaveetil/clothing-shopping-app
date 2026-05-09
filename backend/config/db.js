const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const seedDatabase = require('./seed');

const connectDB = async () => {
  try {
    // Increased timeout to 20s for cloud connections
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 20000
    });
    console.log('Connected to Primary MongoDB: ' + conn.connection.host);
    await seedDatabase();
  } catch (error) {
    console.error('Primary MongoDB Error:', error.message);
    console.log('Primary MongoDB connection failed. Trying in-memory fallback...');
    try {
      // Added instance opts to increase timeout on Windows
      const mongoServer = await MongoMemoryServer.create({
        instance: {
          spawnTimeout: 60000 // 60 seconds
        }
      });
      const mongoUri = mongoServer.getUri();
      await mongoose.connect(mongoUri);
      console.log('Connected to In-Memory MongoDB Fallback');
      await seedDatabase();
    } catch (err) {
      console.error('Database connection failed completely:', err.message);
      console.log('Please check your internet connection or MongoDB Atlas IP whitelist.');
      process.exit(1);
    }
  }
};

module.exports = connectDB;
