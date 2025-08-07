import request from 'supertest';
import app from '../../src/app';

beforeAll(async () => {
  await app.start();
});

describe('Authentication Integration Tests', () => {
  test('should register and authenticate a user', async () => {
    const registerRes = await request(app)
      .post('/api/register')
      .send({ email: 'integration@example.com', password: 'password123' });
    expect(registerRes.statusCode).toEqual(201);

    const loginRes = await request(app)
      .post('/api/login')
      .send({ email: 'integration@example.com', password: 'password123' });
    expect(loginRes.statusCode).toEqual(200);
    expect(loginRes.body).toHaveProperty('token');
  });
});