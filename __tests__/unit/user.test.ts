import { createUser, getUser } from '../services/user';
import { testUser } from '../test-utils/tests';

describe('User Service', () => {
  it('should create a user successfully', async () => {
    const user = await createUser(testUser);
    expect(user).toHaveProperty('id');
    expect(user.username).toBe(testUser.username);
  });

  it('should retrieve a user by ID', async () => {
    const user = await getUser(testUser.id);
    expect(user).toHaveProperty('username', testUser.username);
  });
});