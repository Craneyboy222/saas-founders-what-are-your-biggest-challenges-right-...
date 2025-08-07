import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';
import { authenticateToken } from '../middleware/authentication';
import { authorizeUser } from '../middleware/authorization';
import { Order, OrderStatus } from '../models/Order';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for validating order request
const validateOrderRequest = [
  body('customerId').isUUID().withMessage('Invalid customer ID'),
  body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item'),
  body('items.*.productId').isUUID().withMessage('Invalid product ID'),
  body('items.*.quantity').isInt({ gt: 0 }).withMessage('Quantity must be greater than zero'),
];

// Error handling middleware
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// POST /api/orders - Create a new order
router.post(
  '/',
  authenticateToken,
  authorizeUser('create_order'),
  validateOrderRequest,
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { customerId, items } = req.body;
      const newOrder = new Order({
        id: uuidv4(),
        customerId,
        items,
        status: OrderStatus.PENDING,
        createdAt: new Date(),
      });
      await newOrder.save();
      logger.info('Order created successfully', { orderId: newOrder.id });
      res.status(201).json(newOrder);
    } catch (error) {
      logger.error('Error creating order', { error });
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// GET /api/orders/:orderId - Get order details
router.get(
  '/:orderId',
  authenticateToken,
  authorizeUser('view_order'),
  param('orderId').isUUID().withMessage('Invalid order ID'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { orderId } = req.params;
      const order = await Order.findById(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(order);
    } catch (error) {
      logger.error('Error fetching order', { error });
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// PUT /api/orders/:orderId - Update order status
router.put(
  '/:orderId',
  authenticateToken,
  authorizeUser('update_order'),
  param('orderId').isUUID().withMessage('Invalid order ID'),
  body('status').isIn(Object.values(OrderStatus)).withMessage('Invalid order status'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { orderId } = req.params;
      const { status } = req.body;
      const order = await Order.findById(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      order.status = status;
      await order.save();
      logger.info('Order status updated successfully', { orderId: order.id, status });
      res.json(order);
    } catch (error) {
      logger.error('Error updating order', { error });
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;
