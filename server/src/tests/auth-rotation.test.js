import request from 'supertest';
import { User } from '../models/User.js';
import { RefreshToken } from '../models/RefreshToken.js';
import { extractCookieValue } from './helpers/cookies.js';
import { clearDatabase, connectTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';

const PASSWORD = 'StrongPass#12345';
let app;

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  process.env.ACCESS_TOKEN_SECRET = 'test_access_secret';
  process.env.REFRESH_TOKEN_SECRET = 'test_refresh_secret';
  process.env.ACCESS_TOKEN_EXPIRES_IN = '15m';
  process.env.REFRESH_TOKEN_EXPIRES_IN = '7d';
  ({ default: app } = await import('../app.js'));
  await connectTestDatabase();
});

afterAll(async () => {
  await disconnectTestDatabase();
});

beforeEach(async () => {
  await clearDatabase();
});

describe('Auth refresh token rotation', () => {
  it('issues access and refresh cookies on signup', async () => {
    const response = await request(app).post('/api/auth/signup').send({
      name: 'Token User',
      email: 'token-user@example.com',
      password: PASSWORD
    });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.user.email).toBe('token-user@example.com');
    expect(extractCookieValue(response.headers['set-cookie'], 'accessToken')).toBeTruthy();
    expect(extractCookieValue(response.headers['set-cookie'], 'refreshToken')).toBeTruthy();

    const sessions = await RefreshToken.countDocuments();
    expect(sessions).toBe(1);
  });

  it('rotates refresh tokens and revokes old refresh sessions', async () => {
    const agent = request.agent(app);
    const signupResponse = await agent.post('/api/auth/signup').send({
      name: 'Rotate User',
      email: 'rotate-user@example.com',
      password: PASSWORD
    });

    const initialRefreshToken = extractCookieValue(signupResponse.headers['set-cookie'], 'refreshToken');
    expect(initialRefreshToken).toBeTruthy();

    const refreshResponse = await agent.post('/api/auth/refresh');
    expect(refreshResponse.status).toBe(200);
    expect(refreshResponse.body.success).toBe(true);

    const sessions = await RefreshToken.find().sort({ createdAt: 1 });
    expect(sessions.length).toBe(2);
    expect(sessions[0].revokedAt).not.toBeNull();
    expect(sessions[1].revokedAt).toBeNull();
  });

  it('revokes all active sessions when an old refresh token is reused', async () => {
    const agent = request.agent(app);
    const signupResponse = await agent.post('/api/auth/signup').send({
      name: 'Reuse User',
      email: 'reuse-user@example.com',
      password: PASSWORD
    });

    const oldRefreshToken = extractCookieValue(signupResponse.headers['set-cookie'], 'refreshToken');
    expect(oldRefreshToken).toBeTruthy();

    const firstRefresh = await agent.post('/api/auth/refresh');
    expect(firstRefresh.status).toBe(200);

    const replayAttempt = await request(app)
      .post('/api/auth/refresh')
      .set('Cookie', [`refreshToken=${oldRefreshToken}`]);

    expect(replayAttempt.status).toBe(401);

    const user = await User.findOne({ email: 'reuse-user@example.com' });
    const activeSessions = await RefreshToken.countDocuments({ user: user._id, revokedAt: null });
    expect(activeSessions).toBe(0);
  });
});
