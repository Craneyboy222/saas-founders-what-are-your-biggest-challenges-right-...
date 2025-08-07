import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { logger } from '../utils/logger';

class AdminService {
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      // Check if user has admin privileges
      if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Forbidden' });
      }
      const users = await User.findAll();
      res.json(users);
    } catch (error) {
      logger.error('Error fetching users:', error);
      next(error);
    }
  }

  // Additional role-based access methods can be added here
}

export default new AdminService();