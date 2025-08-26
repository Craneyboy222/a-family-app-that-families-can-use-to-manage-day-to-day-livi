import { query } from '../src/db';

export const createUser = async (username: string, password: string, email: string) => {
  return await query('INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING id', [username, password, email]);
};

export const createFamily = async (name: string) => {
  return await query('INSERT INTO Family (name) VALUES ($1) RETURNING id', [name]);
};

// More helper functions for creating test data...