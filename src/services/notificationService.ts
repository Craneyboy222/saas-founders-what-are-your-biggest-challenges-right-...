import { EventEmitter } from 'events';
import { logger } from '../utils/logger';

class NotificationService {
  private eventEmitter: EventEmitter;

  constructor() {
    this.eventEmitter = new EventEmitter();
  }

  sendNotification(event: string, data: any): void {
    try {
      this.eventEmitter.emit(event, data);
    } catch (error) {
      logger.error('Error sending notification:', error);
      throw new Error('Notification sending failed');
    }
  }

  onNotification(event: string, listener: (data: any) => void): void {
    this.eventEmitter.on(event, listener);
  }
}

export const notificationService = new NotificationService();