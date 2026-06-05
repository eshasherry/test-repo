const request = require('supertest');
const { createApp } = require('../src/app');
const userStore = require('../src/userStore');

let app;

beforeEach(() => {
  userStore._clear();   // fresh store for every test
  app = createApp();
});

// ---------------------------------------------------------------------------
// Health check
// ---------------------------------------------------------------------------
describe('GET /health', () => {
  it('returns 200 with status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

// ---------------------------------------------------------------------------
// POST /auth/register
// ---------------------------------------------------------------------------
describe('POST /auth/register', () => {
  it('registers a new user and returns 201', async () => {
    const res = await request(app)
      .post('/auth/register')
      .send({ username: 'alice', password: 'password1' });

    expect(res.status).toBe(201);
    expect(res.body.message).toMatch(/registered/i);
  });

  it('returns 409 when username is already taken', async () => {
    await request(app)
      .post('/auth/register')
      .send({ username: 'alice', password: 'password1' });

    const res = await request(app)
      .post('/auth/register')
      .send({ username: 'alice', password: 'different1' });

    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/taken/i);
  });

  it('returns 400 when username is missing', async () => {
    const res = await request(app)
      .post('/auth/register')
      .send({ password: 'password1' });

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/username/i);
  });

  it('returns 400 when password is too short', async () => {
    const res = await request(app)
      .post('/auth/register')
      .send({ username: 'bob', password: 'abc' });

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/password/i);
  });
});

// ---------------------------------------------------------------------------
// POST /auth/login
// ---------------------------------------------------------------------------
describe('POST /auth/login', () => {
  beforeEach(async () => {
    await request(app)
      .post('/auth/register')
      .send({ username: 'alice', password: 'password1' });
  });

  it('returns 200 and a token for valid credentials', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ username: 'alice', password: 'password1' });

    expect(res.status).toBe(200);
    expect(typeof res.body.token).toBe('string');
    expect(res.body.token.length).toBeGreaterThan(0);
  });

  it('returns 401 for wrong password', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ username: 'alice', password: 'wrongpass' });

    expect(res.status).toBe(401);
    expect(res.body.error).toMatch(/invalid credentials/i);
  });

  it('returns 401 for unknown username', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ username: 'nobody', password: 'password1' });

    expect(res.status).toBe(401);
    expect(res.body.error).toMatch(/invalid credentials/i);
  });

  it('returns 400 when body fields are missing', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({});

    expect(res.status).toBe(400);
  });
});

// ---------------------------------------------------------------------------
// GET /auth/me  (protected route)
// ---------------------------------------------------------------------------
describe('GET /auth/me', () => {
  let token;

  beforeEach(async () => {
    await request(app)
      .post('/auth/register')
      .send({ username: 'alice', password: 'password1' });

    const loginRes = await request(app)
      .post('/auth/login')
      .send({ username: 'alice', password: 'password1' });

    token = loginRes.body.token;
  });

  it('returns 200 and the username for a valid token', async () => {
    const res = await request(app)
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.username).toBe('alice');
  });

  it('returns 401 when no token is provided', async () => {
    const res = await request(app).get('/auth/me');
    expect(res.status).toBe(401);
  });

  it('returns 401 for a tampered token', async () => {
    const res = await request(app)
      .get('/auth/me')
      .set('Authorization', 'Bearer this.is.not.valid');

    expect(res.status).toBe(401);
  });

  it('returns 401 when Authorization header is malformed', async () => {
    const res = await request(app)
      .get('/auth/me')
      .set('Authorization', token); // missing "Bearer " prefix

    expect(res.status).toBe(401);
  });
});
