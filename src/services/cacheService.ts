import Redis from 'ioredis';
import { logger } from '../utils/logger';

class CacheService {
  private redis: Redis.Redis;

  constructor() {
    this.redis = new Redis();
  }

  async setCache(key: string, value: string, ttl: number = 3600) {
    try {
      await this.redis.setex(key, ttl, value);
    } catch (error) {
      logger.error('Error setting cache:', error);
      throw error;
    }
  }

  async getCache(key: string): Promise<string | null> {
    try {
      return await this.redis.get(key);
    } catch (error) {
      logger.error('Error getting cache:', error);
      throw error;
    }
  }
}

export default new CacheService();