import { Pool } from 'pg';

class ReviewRepository {
  constructor(private db: Pool) {}

  async createReview(userId: string, productId: string, rating: number, comment: string) {
    const id = uuidv4();
    const createdAt = new Date();
    try {
      await this.db.query(
        'INSERT INTO Reviews (id, userId, productId, rating, comment, createdAt) VALUES ($1, $2, $3, $4, $5, $6)',
        [id, userId, productId, rating, comment, createdAt]
      );
      return { id, userId, productId, rating, comment, createdAt };
    } catch (error) {
      console.error('Error creating review:', error);
      throw new Error('Could not create review');
    }
  }

  async getReviewsByProductId(productId: string) {
    try {
      const result = await this.db.query('SELECT * FROM Reviews WHERE productId = $1', [productId]);
      return result.rows;
    } catch (error) {
      console.error('Error fetching reviews:', error);
      throw new Error('Could not fetch reviews');
    }
  }
}

export default ReviewRepository;