import { Pool } from 'pg';

class OrderRepository {
  constructor(private db: Pool) {}

  async createOrder(userId: string, productId: string, quantity: number) {
    const id = uuidv4();
    const createdAt = new Date();
    try {
      await this.db.query(
        'INSERT INTO Orders (id, userId, productId, quantity, createdAt) VALUES ($1, $2, $3, $4, $5)',
        [id, userId, productId, quantity, createdAt]
      );
      return { id, userId, productId, quantity, createdAt };
    } catch (error) {
      console.error('Error creating order:', error);
      throw new Error('Could not create order');
    }
  }

  async getOrderById(id: string) {
    try {
      const result = await this.db.query('SELECT * FROM Orders WHERE id = $1', [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error fetching order:', error);
      throw new Error('Could not fetch order');
    }
  }
}

export default OrderRepository;