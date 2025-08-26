import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async logAction(userId: number, action: string, details: string, timestamp: Date): Promise<any> {
    try {
      const result = await this.pool.query('INSERT INTO AuditLog (user_id, action, details, timestamp) VALUES ($1, $2, $3, $4) RETURNING *', [userId, action, details, timestamp]);
      return result.rows[0];
    } catch (error) {
      console.error('Error logging action:', error);
      throw new Error('Database error');
    }
  }

  async getLogsByUser(userId: number): Promise<any[]> {
    try {
      const result = await this.pool.query('SELECT * FROM AuditLog WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error retrieving logs:', error);
      throw new Error('Database error');
    }
  }
}