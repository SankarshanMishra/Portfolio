const jwt = require('jsonwebtoken');
const { app, request, useTestDb } = require('./helpers');
const Admin = require('../src/models/Admin');

useTestDb();

describe('POST /api/auth/login', () => {
  it('returns 400 when the password is missing', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'admin@example.com' });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/required/i);
  });

  it('returns 401 for a wrong password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@example.com', password: 'wrong-password' });
    expect(res.status).toBe(401);
    expect(res.body.token).toBeUndefined();
  });

  it('returns a valid JWT for the correct password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@example.com', password: process.env.ADMIN_PASSWORD });
    expect(res.status).toBe(200);
    const payload = jwt.verify(res.body.token, process.env.JWT_SECRET);
    expect(payload.id).toBeDefined();
  });

  it('stores only a bcrypt hash of the admin password, never the plain text', async () => {
    await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@example.com', password: process.env.ADMIN_PASSWORD });
    const admin = await Admin.findOne().select('+passwordHash').lean();
    expect(admin.passwordHash).toMatch(/^\$2[aby]\$/);
    expect(JSON.stringify(admin)).not.toContain(process.env.ADMIN_PASSWORD);
  });

  it('keeps working on repeat logins (admin is created once, then reused)', async () => {
    const body = { email: 'admin@example.com', password: process.env.ADMIN_PASSWORD };
    expect((await request(app).post('/api/auth/login').send(body)).status).toBe(200);
    expect((await request(app).post('/api/auth/login').send(body)).status).toBe(200);
    expect(await Admin.countDocuments()).toBe(1);
  });
});
