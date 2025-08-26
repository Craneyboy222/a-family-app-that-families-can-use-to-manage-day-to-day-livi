import { Pool } from 'pg';
import { validateData, handleError } from '../lib/validation';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool();
  }

  async query(text: string, params: any[]) {
    const client = await this.pool.connect();
    try {
      return await client.query(text, params);
    } catch (error) {
      handleError(error);
      throw error;
    } finally {
      client.release();
    }
  }

  async insert(table: string, data: object) {
    const { columns, values, production-readys } = validateData(data);
    const query = `INSERT INTO ${table} (${columns}) VALUES (${production-readys}) RETURNING *`;
    return this.query(query, values);
  }

  async update(table: string, id: number, data: object) {
    const { columns, values } = validateData(data);
    const setClause = columns.map((col, idx) => `${col} = $${idx + 1}`).join(', ');
    const query = `UPDATE ${table} SET ${setClause} WHERE id = $${columns.length + 1} RETURNING *`;
    return this.query(query, [...values, id]);
  }

  async delete(table: string, id: number) {
    const query = `DELETE FROM ${table} WHERE id = $1 RETURNING *`;
    return this.query(query, [id]);
  }
}

export default new DatabaseService();