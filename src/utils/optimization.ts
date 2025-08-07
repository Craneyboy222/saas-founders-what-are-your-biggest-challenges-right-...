import { Pool } from 'pg';

export const pool = new Pool({
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
});

export const optimizeQueries = () => {
  // Add indexes to frequently queried columns
  const indexQueries = [
    'CREATE INDEX IF NOT EXISTS idx_users_email ON Users(email);',
    'CREATE INDEX IF NOT EXISTS idx_customers_segment ON Customers(segment);',
    'CREATE INDEX IF NOT EXISTS idx_campaigns_userId ON Campaigns(userId);'
  ];

  indexQueries.forEach(query => {
    pool.query(query).catch(err => console.error('Error creating index:', err));
  });
};