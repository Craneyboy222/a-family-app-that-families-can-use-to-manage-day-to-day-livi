import { query } from './database';
import fs from 'fs';
import path from 'path';

export async function runMigrations() {
  const migrationsPath = path.join(__dirname, '../../migrations');
  const files = fs.readdirSync(migrationsPath);

  for (const file of files) {
    const filePath = path.join(migrationsPath, file);
    const sql = fs.readFileSync(filePath, 'utf8');
    try {
      await query(sql);
      console.log(`Migration ${file} was successfully applied.`);
    } catch (err) {
      console.error(`Error applying migration ${file}:`, err);
      throw err;
    }
  }
}