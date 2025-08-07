import { Pool } from 'pg';

class AuditLogRepository {
  constructor(private db: Pool) {}

  async createLog(userId: string, action: string, details: string) {
    const id = uuidv4();
    const timestamp = new Date();
    try {
      await this.db.query(
        'INSERT INTO AuditLogs (id, userId, action, details, timestamp) VALUES ($1, $2, $3, $4, $5)',
        [id, userId, action, details, timestamp]
      );
      return { id, userId, action, details, timestamp };
    } catch (error) {
      console.error('Error creating audit log:', error);
      throw new Error('Could not create audit log');
    }
  }

  async getLogsByUserId(userId: string) {
    try {
      const result = await this.db.query('SELECT * FROM AuditLogs WHERE userId = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error fetching audit logs:', error);
      throw new Error('Could not fetch audit logs');
    }
  }
}

export default AuditLogRepository;