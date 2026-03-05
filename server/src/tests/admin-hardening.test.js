import request from 'supertest';
import { User } from '../models/User.js';
import { clearDatabase, connectTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';

const ADMIN_PASSWORD = 'AdminStrong#12345';
const STUDENT_PASSWORD = 'StudentStrong#12345';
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

const createAdminSession = async () => {
  const admin = await User.create({
    name: 'Primary Admin',
    email: 'primary-admin@example.com',
    password: ADMIN_PASSWORD,
    role: 'admin'
  });

  const agent = request.agent(app);
  const loginResponse = await agent.post('/api/auth/login').send({
    email: admin.email,
    password: ADMIN_PASSWORD
  });

  expect(loginResponse.status).toBe(200);
  return { agent, admin };
};

describe('Admin hardening controls', () => {
  it('rejects invalid ObjectId values in admin routes', async () => {
    const { agent } = await createAdminSession();

    const response = await agent.patch('/api/users/not-an-object-id/role').send({ role: 'student' });
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it('prevents an admin from deleting their own account', async () => {
    const { agent, admin } = await createAdminSession();

    const response = await agent.delete(`/api/users/${admin._id.toString()}`);
    expect(response.status).toBe(400);
    expect(response.body.message).toMatch(/cannot delete your own account/i);
  });

  it('prevents an admin from demoting their own role', async () => {
    const { agent, admin } = await createAdminSession();

    const demoteResponse = await agent.patch(`/api/users/${admin._id.toString()}/role`).send({ role: 'student' });
    expect(demoteResponse.status).toBe(400);
    expect(demoteResponse.body.message).toMatch(/cannot remove your own admin role/i);
  });

  it('rejects course payloads with discounted price greater than base amount', async () => {
    const { agent } = await createAdminSession();

    const response = await agent.post('/api/courses').send({
      title: 'Invalid Pricing Program',
      category: 'Product Design',
      level: 'Beginner',
      shortDescription: 'A valid short description for the course payload.',
      description:
        'This description is long enough to satisfy validation requirements while intentionally using invalid pricing.',
      thumbnail: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80',
      duration: '12 Weeks',
      pricing: {
        currency: 'USD',
        amount: 500,
        discountedAmount: 700
      },
      instructor: {
        name: 'Test Instructor',
        title: 'Design Lead',
        bio: 'An experienced mentor with enough bio text for validator constraints.',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80'
      },
      modules: [],
      skills: ['UX'],
      featured: false,
      published: true
    });

    expect(response.status).toBe(400);
    expect(response.body.errors.fieldErrors.pricing[0]).toMatch(/discounted amount/i);
  });

  it('allows admin to manage non-admin users safely', async () => {
    const { agent } = await createAdminSession();
    const student = await User.create({
      name: 'Student User',
      email: 'student-user@example.com',
      password: STUDENT_PASSWORD,
      role: 'student'
    });

    const updateResponse = await agent.patch(`/api/users/${student._id.toString()}/role`).send({ role: 'admin' });
    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.data.role).toBe('admin');
  });
});
