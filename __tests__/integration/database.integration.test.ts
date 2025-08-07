import request from 'supertest';
import app from '../src/app';
import { expect } from '@jest/globals';

describe('Database Integration Tests', () => {
  test('should register a new user', async () => {
    const response = await request(app).post('/api/register').send({ name: 'Alice', email: 'alice@example.com', password: 'password' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  test('should create a new campaign', async () => {
    const response = await request(app).post('/api/campaigns').send({ userId: 'some-user-id', name: 'New Campaign', description: 'Campaign description', segment: 'general' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  // Additional tests for retrieving customers, analytics, and integrations
});