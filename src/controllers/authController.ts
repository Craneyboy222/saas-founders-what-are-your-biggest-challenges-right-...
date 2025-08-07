import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import logger from '../utils/logger';

export const authenticateToken = (req: Request, res: Response, next: Function) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Access denied' });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = verified;
    next();
  } catch (err) {
    logger.error('Invalid Token', err);
    return res.status(400).json({ error: 'Invalid token' });
  }
};