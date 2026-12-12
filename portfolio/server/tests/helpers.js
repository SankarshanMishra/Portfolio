const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const request = require('supertest');
const app = require('../src/app');

let mongod;

// Call inside a describe/file to get a fresh in-memory MongoDB.
function useTestDb() {
  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    await mongoose.connect(mongod.getUri());
  });

  afterEach(async () => {
    const { collections } = mongoose.connection;
    await Promise.all(Object.values(collections).map((c) => c.deleteMany({})));
  });

  afterAll(async () => {
    await mongoose.disconnect();
    if (mongod) await mongod.stop();
  });
}

async function loginToken() {
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'admin@example.com', password: process.env.ADMIN_PASSWORD });
  return res.body.token;
}

const sampleProject = (overrides = {}) => ({
  title: 'Test Project',
  shortDescription: 'A short description',
  fullDescription: 'A longer description of the project',
  tags: ['Web'],
  stack: ['React', 'Node.js'],
  links: { live: 'example.com', repo: 'github.com/example/repo' },
  ...overrides
});

module.exports = { app, request, useTestDb, loginToken, sampleProject };
