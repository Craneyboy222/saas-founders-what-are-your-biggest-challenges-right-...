import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';
import { authenticateAdmin } from '../middleware/auth';
import { logger } from '../middleware/logger';
import { User, Campaign, Integration } from '../models';

const router = express.Router();

// Middleware for admin authentication and authorization
router.use(authenticateAdmin);

// Error handling middleware
router.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Route for retrieving all users
router.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Route for deleting a user by ID
router.delete('/users/:id', [
  param('id').isUUID().withMessage('Invalid user ID')
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { id } = req.params;
    await User.destroy({ where: { id } });
    res.status(204).send();
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// Route for retrieving all campaigns
router.get('/campaigns', async (req: Request, res: Response) => {
  try {
    const campaigns = await Campaign.findAll();
    res.json(campaigns);
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ error: 'Failed to fetch campaigns' });
  }
});

// Route for updating campaign status
router.patch('/campaigns/:id/status', [
  param('id').isUUID().withMessage('Invalid campaign ID'),
  body('status').isIn(['active', 'paused', 'completed']).withMessage('Invalid status')
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { id } = req.params;
    const { status } = req.body;
    await Campaign.update({ status }, { where: { id } });
    res.status(200).json({ message: 'Campaign status updated' });
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ error: 'Failed to update campaign status' });
  }
});

// Route for listing integrations
router.get('/integrations', async (req: Request, res: Response) => {
  try {
    const integrations = await Integration.findAll();
    res.json(integrations);
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ error: 'Failed to fetch integrations' });
  }
});

export default router;
