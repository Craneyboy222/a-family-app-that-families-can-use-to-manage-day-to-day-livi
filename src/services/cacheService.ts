import Redis from 'ioredis';
import { logger } from '../utils/logger';

const redis = new Redis();

export class CacheService {
  async getCache(key: string) {
    try {
      return await redis.get(key);
    } catch (error) {
      logger.error('Error fetching from cache', error);
      throw error;
    }
  }

  async setCache(key: string, value: string, ttl: number) {
    try {
      await redis.set(key, value, 'EX', ttl);
    } catch (error) {
      logger.error('Error setting cache', error);
      throw error;
    }
  }

  async clearCache(key: string) {
    try {
      await redis.del(key);
    } catch (error) {
      logger.error('Error clearing cache', error);
      throw error;
    }
  }
}