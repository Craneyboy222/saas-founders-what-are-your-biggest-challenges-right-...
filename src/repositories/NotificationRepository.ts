import { Pool } from 'pg';

class NotificationRepository {
  constructor(private db: Pool) {}

  async createNotification(userId: string, message: string) {
    const id = uuidv4();
    const createdAt = new Date();
    try {
      await this.db.query(
        'INSERT INTO Notifications (id, userId, message, createdAt) VALUES ($1, $2, $3, $4)',
        [id, userId, message, createdAt]
      );
      return { id, userId, message, createdAt };
    } catch (error) {
      console.error('Error creating notification:', error);
      throw new Error('Could not create notification');
    }
  }

  async getNotificationsByUserId(userId: string) {
    try {
      const result = await this.db.query('SELECT * FROM Notifications WHERE userId = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error fetching notifications:', error);
      throw new Error('Could not fetch notifications');
    }
  }
}

export default NotificationRepository;