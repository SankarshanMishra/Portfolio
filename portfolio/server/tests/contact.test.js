const { app, request, useTestDb, loginToken } = require('./helpers');
const Message = require('../src/models/Message');

useTestDb();

const valid = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  subject: 'Hello',
  message: 'I enjoyed your portfolio.'
};

describe('POST /api/contact validation', () => {
  it('accepts a valid message and stores it as unread', async () => {
    const res = await request(app).post('/api/contact').send(valid);
    expect(res.status).toBe(201);
    const saved = await Message.findOne().lean();
    expect(saved).toMatchObject({ ...valid, read: false });
  });

  it('rejects an empty body and reports every missing field', async () => {
    const res = await request(app).post('/api/contact').send({});
    expect(res.status).toBe(400);
    const fields = new Set(res.body.errors.map((e) => e.path));
    expect([...fields]).toEqual(expect.arrayContaining(['name', 'email', 'subject', 'message']));
    expect(await Message.countDocuments()).toBe(0);
  });

  it('rejects an invalid email address', async () => {
    const res = await request(app).post('/api/contact').send({ ...valid, email: 'not-an-email' });
    expect(res.status).toBe(400);
    expect(res.body.errors.map((e) => e.msg)).toContain('Invalid email format');
  });

  it('treats whitespace-only fields as missing', async () => {
    const res = await request(app).post('/api/contact').send({ ...valid, name: '   ', message: '\n\t' });
    expect(res.status).toBe(400);
    expect(res.body.errors.map((e) => e.path)).toEqual(expect.arrayContaining(['name', 'message']));
  });

  it('trims surrounding whitespace before saving', async () => {
    await request(app).post('/api/contact').send({ ...valid, name: '  Ada  ' });
    expect((await Message.findOne()).name).toBe('Ada');
  });

  it('returns 400 for malformed JSON', async () => {
    const res = await request(app).post('/api/contact').set('Content-Type', 'application/json').send('{"name":');
    expect(res.status).toBe(400);
  });
});

describe('GET /api/contact (admin)', () => {
  it('requires a token', async () => {
    const res = await request(app).get('/api/contact');
    expect(res.status).toBe(401);
  });

  it('returns messages newest first for the admin', async () => {
    await Message.create({ ...valid, subject: 'Older', createdAt: new Date('2026-01-01') });
    await Message.create({ ...valid, subject: 'Newer', createdAt: new Date('2026-06-01') });
    const token = await loginToken();
    const res = await request(app).get('/api/contact').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.map((m) => m.subject)).toEqual(['Newer', 'Older']);
  });
});
