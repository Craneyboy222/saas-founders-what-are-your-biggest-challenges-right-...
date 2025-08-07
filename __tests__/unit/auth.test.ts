import { registerUser, loginUser } from '../src/services/auth';
import { mockUser } from '../test-utils/mocks';

describe('Authentication Service', () => {
  test('should register a user successfully', async () => {
    const user = await registerUser(mockUser);
    expect(user).toHaveProperty('id');
    expect(user.email).toBe(mockUser.email);
  });

  test('should login a user successfully', async () => {
    const token = await loginUser(mockUser.email, mockUser.password);
    expect(token).toBeDefined();
  });

  test('should fail to login with incorrect password', async () => {
    await expect(loginUser(mockUser.email, 'wrongpassword')).rejects.toThrow('Authentication failed');
  });
});