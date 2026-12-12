require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 5000,
  MONGO_URI: process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio',
  DB_NAME: process.env.DB_NAME || 'portfolio',
  JWT_SECRET: process.env.JWT_SECRET || 'your-jwt-secret',
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'defaultAdminPassword123',
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  NODE_ENV: process.env.NODE_ENV || 'development'
};