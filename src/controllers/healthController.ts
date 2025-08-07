import { Request, Response } from 'express';
import logger from '../utils/logger';

export const healthCheck = (req: Request, res: Response) => {
  try {
    res.status(200).json({ status: 'Healthy' });
  } catch (err) {
    logger.error('Health check failed', err);
    res.status(500).json({ status: 'Unhealthy', error: 'Internal server error' });
  }
};