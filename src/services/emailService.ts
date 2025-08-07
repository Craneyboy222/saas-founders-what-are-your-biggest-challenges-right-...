import sgMail from '@sendgrid/mail';
import { logger } from '../utils/logger';

sgMail.setApiKey(process.env.SENDGRID_API_KEY || '');

class EmailService {
  async sendEmail(to: string, subject: string, html: string): Promise<void> {
    try {
      const msg = {
        to,
        from: 'no-reply@enterpriseapp.com',
        subject,
        html,
      };
      await sgMail.send(msg);
    } catch (error) {
      logger.error('Email sending error:', error);
      throw new Error('Email sending failed');
    }
  }
}

export const emailService = new EmailService();