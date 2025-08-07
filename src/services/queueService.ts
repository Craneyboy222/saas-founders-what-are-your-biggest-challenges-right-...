import Bull from 'bull';
import { logger } from '../utils/logger';

class QueueService {
  private queue: Bull.Queue;

  constructor() {
    this.queue = new Bull('job-queue');
    this.queue.process(async (job) => {
      try {
        logger.info(`Processing job ${job.id}`);
        // Process job logic here
      } catch (error) {
        logger.error(`Error processing job ${job.id}:`, error);
        throw error;
      }
    });
  }

  async addJob(data: any) {
    try {
      await this.queue.add(data);
      logger.info('Job added to queue');
    } catch (error) {
      logger.error('Error adding job to queue:', error);
      throw error;
    }
  }
}

export default new QueueService();