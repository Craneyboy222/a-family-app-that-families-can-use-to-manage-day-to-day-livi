import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createNotification(familyId: number, content: string, timestamp: Date): Promise<any> {
    try {
      const result = await this.pool.query('INSERT INTO Notifications (family_id, content, timestamp) VALUES ($1, $2, $3) RETURNING *', [familyId, content, timestamp]);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating notification:', error);
      throw new Error('Database error');
    }
  }

  async getNotificationsByFamily(familyId: number): Promise<any[]> {
    try {
      const result = await this.pool.query('SELECT * FROM Notifications WHERE family_id = $1', [familyId]);
      return result.rows;
    } catch (error) {
      console.error('Error retrieving notifications:', error);
      throw new Error('Database error');
    }
  }
}