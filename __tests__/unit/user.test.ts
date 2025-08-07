import { getUserById } from '../src/services/user';
import { mockUser } from '../test-utils/mocks';

describe('User Service', () => {
  test('should retrieve a user by ID', async () => {
    const user = await getUserById(mockUser.id);
    expect(user).toHaveProperty('id', mockUser.id);
    expect(user.email).toBe(mockUser.email);
  });
});