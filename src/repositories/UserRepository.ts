import { Pool } from 'pg';
import { v4 as uuidv4 } from 'uuid';

class UserRepository {
  constructor(private db: Pool) {}

  async createUser(name: string, email: string, passwordHash: string) {
    const id = uuidv4();
    const createdAt = new Date();
    try {
      await this.db.query(
        'INSERT INTO Users (id, name, email, passwordHash, createdAt) VALUES ($1, $2, $3, $4, $5)',
        [id, name, email, passwordHash, createdAt]
      );
      return { id, name, email, createdAt };
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Could not create user');
    }
  }

  async getUserByEmail(email: string) {
    try {
      const result = await this.db.query('SELECT * FROM Users WHERE email = $1', [email]);
      return result.rows[0];
    } catch (error) {
      console.error('Error fetching user:', error);
      throw new Error('Could not fetch user');
    }
  }

  async getUserById(id: string) {
    try {
      const result = await this.db.query('SELECT * FROM Users WHERE id = $1', [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error fetching user:', error);
      throw new Error('Could not fetch user');
    }
  }
}

export default UserRepository;