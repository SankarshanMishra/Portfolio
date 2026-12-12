const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const { MONGO_URI, DB_NAME } = require('./config/env');
    await mongoose.connect(MONGO_URI, { dbName: DB_NAME });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;