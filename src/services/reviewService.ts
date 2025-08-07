import { v4 as uuidv4 } from 'uuid';
import { db } from '../database';
import { logger } from '../utils/logger';

interface Review {
  id: string;
  productId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

class ReviewService {
  async createReview(productId: string, userId: string, rating: number, comment: string): Promise<Review> {
    try {
      const review: Review = {
        id: uuidv4(),
        productId,
        userId,
        rating,
        comment,
        createdAt: new Date(),
      };
      await db('Reviews').insert(review);
      return review;
    } catch (error) {
      logger.error('Error creating review:', error);
      throw new Error('Review creation failed');
    }
  }

  async getReviewsByProductId(productId: string): Promise<Review[]> {
    try {
      const reviews = await db('Reviews').where({ productId });
      return reviews;
    } catch (error) {
      logger.error('Error fetching reviews by product ID:', error);
      throw new Error('Review retrieval failed');
    }
  }
}

export const reviewService = new ReviewService();