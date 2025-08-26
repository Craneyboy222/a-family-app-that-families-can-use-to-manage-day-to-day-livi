import { authenticateUser, authorizeUser } from '../services/auth';
import { testUser } from '../test-utils/tests';

describe('Authentication Service', () => {
  it('should authenticate a valid user', async () => {
    const result = await authenticateUser(testUser.username, 'validPassword');
    expect(result).toBeTruthy();
  });

  it('should not authenticate an invalid user', async () => {
    const result = await authenticateUser(testUser.username, 'invalidPassword');
    expect(result).toBeFalsy();
  });

  it('should authorize user with correct role', () => {
    const result = authorizeUser(testUser, 'admin');
    expect(result).toBeTruthy();
  });

  it('should not authorize user with incorrect role', () => {
    const result = authorizeUser(testUser, 'guest');
    expect(result).toBeFalsy();
  });
});