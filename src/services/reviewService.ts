import { Pool } from 'pg';
import { Logger } from '../utils/logger';

const pool = new Pool();

export class ReviewService {
  async addReview(userId: number, productId: number, rating: number, comment: string) {
    try {
      const result = await pool.query('INSERT INTO Reviews (user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *', [userId, productId, rating, comment]);
      return result.rows[0];
    } catch (error) {
      Logger.error('Error adding review:', error);
      throw new Error('Review addition failed');
    }
  }
}
