import { Users, Customers, Campaigns, Analytics, Integrations } from '../src/models';
import { expect } from '@jest/globals';

describe('Database Unit Tests', () => {
  test('should create a new user', async () => {
    const user = await Users.create({ name: 'John Doe', email: 'john@example.com', passwordHash: 'hashedpassword' });
    expect(user).toHaveProperty('id');
    expect(user.name).toBe('John Doe');
  });

  test('should create a new customer linked to a user', async () => {
    const user = await Users.create({ name: 'Jane Doe', email: 'jane@example.com', passwordHash: 'hashedpassword' });
    const customer = await Customers.create({ userId: user.id, name: 'Jane Customer', email: 'jane.customer@example.com', segment: 'premium' });
    expect(customer).toHaveProperty('id');
    expect(customer.userId).toBe(user.id);
  });

  // Additional tests for Campaigns, Analytics, and Integrations
});