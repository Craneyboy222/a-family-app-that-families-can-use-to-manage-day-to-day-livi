/* Connection pool configuration */
export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections in pool
  min: 4,  // Minimum number of connections in pool
  idleTimeoutMillis: 30000, // Close idle connections after 30 seconds
  connectionTimeoutMillis: 2000 // Return an error after 2 seconds if connection could not be established
};