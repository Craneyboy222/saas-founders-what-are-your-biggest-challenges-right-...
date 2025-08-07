import { Analytics } from '../models/Analytics';
import { logger } from '../utils/logger';

class AnalyticsService {
  async trackEvent(userId: string, campaignId: string, metric: string, value: number) {
    try {
      const analyticsEntry = await Analytics.create({ userId, campaignId, metric, value, timestamp: new Date() });
      return analyticsEntry;
    } catch (error) {
      logger.error('Error tracking event:', error);
      throw error;
    }
  }

  async getAnalyticsData(userId: string) {
    try {
      const data = await Analytics.findAll({ where: { userId } });
      return data;
    } catch (error) {
      logger.error('Error fetching analytics data:', error);
      throw error;
    }
  }
}

export default new AnalyticsService();