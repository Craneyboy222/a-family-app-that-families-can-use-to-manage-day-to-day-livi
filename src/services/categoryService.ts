import { Pool } from 'pg';
import { Logger } from '../utils/logger';

const pool = new Pool();

export class CategoryService {
  async createCategory(name: string) {
    try {
      const result = await pool.query('INSERT INTO Categories (name) VALUES ($1) RETURNING *', [name]);
      return result.rows[0];
    } catch (error) {
      Logger.error('Error creating category:', error);
      throw new Error('Category creation failed');
    }
  }
}
