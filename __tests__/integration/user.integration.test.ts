import request from 'supertest';
import app from '../../src/app';
import { mockUser } from '../../test-utils/mocks';

beforeAll(async () => {
  await app.start();
});

describe('User Integration Tests', () => {
  test('should retrieve user details', async () => {
    const res = await request(app)
      .get(`/api/users/${mockUser.id}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('email', mockUser.email);
  });
});