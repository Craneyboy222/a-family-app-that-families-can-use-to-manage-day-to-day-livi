import { Pool } from 'pg';

const pool = new Pool({
  max: 20, // Max number of connections
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
});

export const optimizeQuery = async (query, params) => {
  const client = await pool.connect();
  try {
    const res = await client.query(query, params);
    return res.rows;
  } finally {
    client.release();
  }
};

// Add indexes to frequently queried columns
// Example: CREATE INDEX idx_family_id ON Events(family_id);

export const addIndex = async (table, column) => {
  const client = await pool.connect();
  try {
    await client.query(`CREATE INDEX idx_${table}_${column} ON ${table}(${column});`);
  } finally {
    client.release();
  }
};

export default pool;