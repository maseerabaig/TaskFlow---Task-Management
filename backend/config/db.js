const mongoose = require('mongoose');

const connectDB = async () => {
  // mongo URI connection
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI environment variable is not defined');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    // exxit when db fails
    process.exit(1);
  }
};

module.exports = connectDB;