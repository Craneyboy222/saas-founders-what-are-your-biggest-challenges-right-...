import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 100, checkperiod: 120 });

export function setCache(key: string, value: any, ttl?: number): void {
  try {
    cache.set(key, value, ttl);
  } catch (error) {
    console.error('Error setting cache:', error);
    throw new Error('Cache error');
  }
}

export function getCache(key: string): any {
  try {
    return cache.get(key);
  } catch (error) {
    console.error('Error getting cache:', error);
    throw new Error('Cache error');
  }
}

export function deleteCache(key: string): void {
  try {
    cache.del(key);
  } catch (error) {
    console.error('Error deleting cache:', error);
    throw new Error('Cache error');
  }
}