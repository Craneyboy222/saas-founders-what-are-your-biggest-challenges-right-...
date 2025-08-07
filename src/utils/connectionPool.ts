import { Pool } from 'pg';
import { logError } from './logging';

const pool = new Pool({
  max: 20,
  connectionTimeoutMillis: 0,
  idleTimeoutMillis: 0
});

pool.on('error', (err) => {
  logError('Unexpected error on idle client', err);
  process.exit(-1);
});

export const getConnection = async () => {
  try {
    const client = await pool.connect();
    return client;
  } catch (error) {
    logError('Failed to get a connection from the pool:', error);
    throw error;
  }
};