export const CONNECTION_POOL_CONFIG = {
  min: 5, // Minimum number of connections
  max: 20, // Maximum number of connections
  idleTimeoutMillis: 30000, // Time in ms before an idle connection is released
  acquireTimeoutMillis: 10000, // Time in ms to wait for a connection to be acquired
  log: true // Enable logging for connection pool events
};