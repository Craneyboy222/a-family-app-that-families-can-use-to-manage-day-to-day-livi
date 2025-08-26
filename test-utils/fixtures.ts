import { createUser, createFamily } from './helpers';

export const setupTestData = async () => {
  const user = await createUser('testuser', 'hashedPassword', 'testuser@example.com');
  const family = await createFamily('Test Family');

  return { userId: user.rows[0].id, familyId: family.rows[0].id };
};

// More fixtures for setting up consistent test data...