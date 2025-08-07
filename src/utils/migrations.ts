import { query } from './database';
import fs from 'fs';
import path from 'path';

export const runMigrations = async () => {
  const migrationsDir = path.join(__dirname, '../../migrations');
  const files = fs.readdirSync(migrationsDir).filter(file => file.endsWith('.sql'));
  for (const file of files) {
    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf-8');
    try {
      await query(sql);
      console.log(`Migration ${file} executed successfully`);
    } catch (err) {
      console.error(`Error executing migration ${file}:`, err);
      throw err;
    }
  }
};