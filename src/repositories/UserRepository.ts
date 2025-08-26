import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async findById(id: number): Promise<any> {
    try {
      const result = await this.pool.query('SELECT * FROM Users WHERE id = $1', [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error finding user by ID:', error);
      throw new Error('Database error');
    }
  }

  async findByUsername(username: string): Promise<any> {
    try {
      const result = await this.pool.query('SELECT * FROM Users WHERE username = $1', [username]);
      return result.rows[0];
    } catch (error) {
      console.error('Error finding user by username:', error);
      throw new Error('Database error');
    }
  }

  async createUser(username: string, passwordHash: string, email: string): Promise<any> {
    try {
      const result = await this.pool.query('INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING *', [username, passwordHash, email]);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Database error');
    }
  }

  async updateUser(id: number, fields: any): Promise<any> {
    const updates = Object.keys(fields).map((key, i) => `${key} = $${i + 2}`).join(', ');
    const values = Object.values(fields);
    try {
      const result = await this.pool.query(`UPDATE Users SET ${updates} WHERE id = $1 RETURNING *`, [id, ...values]);
      return result.rows[0];
    } catch (error) {
      console.error('Error updating user:', error);
      throw new Error('Database error');
    }
  }
}