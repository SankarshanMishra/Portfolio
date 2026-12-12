const { app, request, useTestDb, loginToken, sampleProject } = require('./helpers');
const Project = require('../src/models/Project');

useTestDb();

describe('Public project routes', () => {
  it('GET /api/projects returns an empty array when there are no projects', async () => {
    const res = await request(app).get('/api/projects');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('GET /api/projects returns projects sorted by order', async () => {
    await Project.create(sampleProject({ title: 'Second', order: 2 }));
    await Project.create(sampleProject({ title: 'First', order: 1 }));
    const res = await request(app).get('/api/projects');
    expect(res.status).toBe(200);
    expect(res.body.map((p) => p.title)).toEqual(['First', 'Second']);
  });

  it('GET /api/projects/:id returns a single project', async () => {
    const p = await Project.create(sampleProject());
    const res = await request(app).get(`/api/projects/${p._id}`);
    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Test Project');
    expect(res.body.stack).toEqual(['React', 'Node.js']);
  });

  it('GET /api/projects/:id returns 404 for an unknown id', async () => {
    const res = await request(app).get('/api/projects/507f1f77bcf86cd799439011');
    expect(res.status).toBe(404);
  });

  it('GET /api/projects/:id returns 404 for a malformed id', async () => {
    const res = await request(app).get('/api/projects/not-an-id');
    expect(res.status).toBe(404);
  });
});

describe('Admin project routes require auth', () => {
  it('rejects POST without a token', async () => {
    const res = await request(app).post('/api/projects').send(sampleProject());
    expect(res.status).toBe(401);
    expect(await Project.countDocuments()).toBe(0);
  });

  it('rejects POST with an invalid token', async () => {
    const res = await request(app)
      .post('/api/projects')
      .set('Authorization', 'Bearer not-a-real-token')
      .send(sampleProject());
    expect(res.status).toBe(401);
  });

  it('rejects PUT and DELETE without a token', async () => {
    const p = await Project.create(sampleProject());
    expect((await request(app).put(`/api/projects/${p._id}`).send({ title: 'x' })).status).toBe(401);
    expect((await request(app).delete(`/api/projects/${p._id}`)).status).toBe(401);
    expect(await Project.countDocuments()).toBe(1);
  });
});

describe('Admin project CRUD', () => {
  let token;
  beforeEach(async () => { token = await loginToken(); });
  const auth = () => ({ Authorization: `Bearer ${token}` });

  it('creates a project', async () => {
    const res = await request(app).post('/api/projects').set(auth()).send(sampleProject());
    expect(res.status).toBe(201);
    expect(res.body._id).toBeDefined();
    expect(await Project.countDocuments()).toBe(1);
  });

  it('rejects a project with missing required fields', async () => {
    const res = await request(app).post('/api/projects').set(auth()).send({ tags: ['Web'] });
    expect(res.status).toBe(400);
    const fields = res.body.errors.map((e) => e.path);
    expect(fields).toEqual(expect.arrayContaining(['title', 'shortDescription', 'fullDescription']));
  });

  it('rejects a project with an unknown tag', async () => {
    const res = await request(app).post('/api/projects').set(auth()).send(sampleProject({ tags: ['Cooking'] }));
    expect(res.status).toBe(400);
    expect(res.body.errors[0].msg).toMatch(/invalid tags/i);
  });

  it('updates a project', async () => {
    const p = await Project.create(sampleProject());
    const res = await request(app).put(`/api/projects/${p._id}`).set(auth()).send({ title: 'Renamed', featured: true });
    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Renamed');
    expect(res.body.featured).toBe(true);
  });

  it('rejects an update that empties the title', async () => {
    const p = await Project.create(sampleProject());
    const res = await request(app).put(`/api/projects/${p._id}`).set(auth()).send({ title: '   ' });
    expect(res.status).toBe(400);
  });

  it('returns 404 when updating a project that does not exist', async () => {
    const res = await request(app).put('/api/projects/507f1f77bcf86cd799439011').set(auth()).send({ title: 'x' });
    expect(res.status).toBe(404);
  });

  it('deletes a project', async () => {
    const p = await Project.create(sampleProject());
    const res = await request(app).delete(`/api/projects/${p._id}`).set(auth());
    expect(res.status).toBe(200);
    expect(await Project.countDocuments()).toBe(0);
  });

  it('returns 404 when deleting a project that does not exist', async () => {
    const res = await request(app).delete('/api/projects/507f1f77bcf86cd799439011').set(auth());
    expect(res.status).toBe(404);
  });
});
