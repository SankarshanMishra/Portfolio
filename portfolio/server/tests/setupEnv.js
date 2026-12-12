// Runs before each test file, before any app code is required.
// dotenv never overrides variables that are already set, so these
// test values win over anything in server/.env.
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-jwt-secret';
process.env.ADMIN_PASSWORD = 'test-admin-password';
process.env.MONGO_URI = 'mongodb://127.0.0.1:1/should-not-be-used';
