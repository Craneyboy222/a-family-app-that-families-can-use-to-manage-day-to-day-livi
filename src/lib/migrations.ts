import { query } from './database';

export const runMigrations = async () => {
  const migrationScripts = [
    `CREATE TABLE IF NOT EXISTS Users (id SERIAL PRIMARY KEY, username VARCHAR(255) UNIQUE NOT NULL, password_hash VARCHAR(255) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL);`,
    `CREATE TABLE IF NOT EXISTS Family (id SERIAL PRIMARY KEY, name VARCHAR(255) NOT NULL);`,
    // Add more scripts here
  ];

  for (const script of migrationScripts) {
    await query(script, []);
  }
};