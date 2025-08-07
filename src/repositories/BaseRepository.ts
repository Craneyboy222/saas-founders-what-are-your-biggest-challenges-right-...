import { Pool } from 'pg';

class BaseRepository {
  protected db: Pool;

  constructor(db: Pool) {
    this.db = db;
  }

  async query(sql: string, params: any[]) {
    try {
      const result = await this.db.query(sql, params);
      return result;
    } catch (error) {
      console.error('Database query error:', error);
      throw new Error('Database query error');
    }
  }
}

export default BaseRepository;