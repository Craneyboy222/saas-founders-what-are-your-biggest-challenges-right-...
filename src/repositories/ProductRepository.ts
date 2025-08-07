import { Pool } from 'pg';

class ProductRepository {
  constructor(private db: Pool) {}

  async createProduct(name: string, category: string, price: number) {
    const id = uuidv4();
    const createdAt = new Date();
    try {
      await this.db.query(
        'INSERT INTO Products (id, name, category, price, createdAt) VALUES ($1, $2, $3, $4, $5)',
        [id, name, category, price, createdAt]
      );
      return { id, name, category, price, createdAt };
    } catch (error) {
      console.error('Error creating product:', error);
      throw new Error('Could not create product');
    }
  }

  async getProductById(id: string) {
    try {
      const result = await this.db.query('SELECT * FROM Products WHERE id = $1', [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error fetching product:', error);
      throw new Error('Could not fetch product');
    }
  }
}

export default ProductRepository;