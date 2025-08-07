import { v4 as uuidv4 } from 'uuid';
import { db } from '../database';
import { logger } from '../utils/logger';

interface Category {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
}

class CategoryService {
  async createCategory(name: string, description: string): Promise<Category> {
    try {
      const category: Category = {
        id: uuidv4(),
        name,
        description,
        createdAt: new Date(),
      };
      await db('Categories').insert(category);
      return category;
    } catch (error) {
      logger.error('Error creating category:', error);
      throw new Error('Category creation failed');
    }
  }

  async getCategoryById(categoryId: string): Promise<Category | null> {
    try {
      const category = await db('Categories').where({ id: categoryId }).first();
      return category || null;
    } catch (error) {
      logger.error('Error fetching category by ID:', error);
      throw new Error('Category retrieval failed');
    }
  }
}

export const categoryService = new CategoryService();