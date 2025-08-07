import express from 'express';
import { validateToken } from '../middleware/authMiddleware';
import customersRoutes from './customers';
import campaignsRoutes from './campaigns';
import analyticsRoutes from './analytics';
import integrationsRoutes from './integrations';

const router = express.Router();

router.use(validateToken);
router.use('/customers', customersRoutes);
router.use('/campaigns', campaignsRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/integrations', integrationsRoutes);

export default router;