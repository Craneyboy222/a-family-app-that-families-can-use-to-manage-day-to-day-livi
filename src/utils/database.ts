import { Pool } from 'pg';
import winston from 'winston';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});

export async function query(text: string, params?: any[]): Promise<any> {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    logger.info('executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err) {
    logger.error('error executing query', { text, params, error: err.message });
    throw err;
  }
}

export async function getClient() {
  const client = await pool.connect();
  const query = client.query;
  const release = client.release;

  // monkey patch the query method to keep track of last query executed
  let lastQuery: string;
  client.query = (...args) => {
    lastQuery = args[0];
    return query.apply(client, args);
  };

  // set a timeout of 5 seconds, if any query is running longer, log it
  const timeout = setTimeout(() => {
    logger.warn('A client has been checked out for more than 5 seconds!', { lastQuery });
  }, 5000);

  client.release = () => {
    clearTimeout(timeout);
    client.query = query;
    client.release = release;
    return release.apply(client);
  };

  return client;
}