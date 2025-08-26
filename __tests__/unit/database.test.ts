import { query } from '../src/db';

describe('Database Unit Tests', () => {
  it('should create a new user', async () => {
    const result = await query('INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING id', ['testuser', 'hashedPassword', 'testuser@example.com']);
    expect(result.rows[0].id).toBeDefined();
  });

  it('should retrieve a user by username', async () => {
    const result = await query('SELECT * FROM Users WHERE username = $1', ['testuser']);
    expect(result.rows[0].username).toBe('testuser');
  });

  // More unit tests for other tables and operations...
});