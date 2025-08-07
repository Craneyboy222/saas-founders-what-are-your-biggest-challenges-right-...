import { Pool } from 'pg';

class CategoryRepository {
  constructor(private db: Pool) {}

  async createCategory(name: string) {
    const id = uuidv4();
    const createdAt = new Date();
    try {
      await this.db.query(
        'INSERT INTO Categories (id, name, createdAt) VALUES ($1, $2, $3)',
        [id, name, createdAt]
      );
      return { id, name, createdAt };
    } catch (error) {
      console.error('Error creating category:', error);
      throw new Error('Could not create category');
    }
  }

  async getCategoryById(id: string) {
    try {
      const result = await this.db.query('SELECT * FROM Categories WHERE id = $1', [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error fetching category:', error);
      throw new Error('Could not fetch category');
    }
  }
}

export default CategoryRepository;