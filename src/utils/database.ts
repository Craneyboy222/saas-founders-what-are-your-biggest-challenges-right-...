import { Pool } from 'pg';
import winston from 'winston';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  defaultMeta: { service: 'database-service' },
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
  ],
});

export const query = async (text: string, params?: any[]) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    logger.info('executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err) {
    logger.error('error executing query', { text, error: err });
    throw err;
  }
};

export const connect = async () => {
  try {
    await pool.connect();
    logger.info('Database connected successfully');
  } catch (err) {
    logger.error('Database connection error', { error: err });
    throw err;
  }
};

export const disconnect = async () => {
  try {
    await pool.end();
    logger.info('Database disconnected successfully');
  } catch (err) {
    logger.error('Database disconnection error', { error: err });
    throw err;
  }
};