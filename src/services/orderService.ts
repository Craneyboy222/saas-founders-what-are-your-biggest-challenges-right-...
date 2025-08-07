import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Pool } from 'pg';
import { validateOrder, validateOrderId } from '../validators/orderValidators';
import { Order, OrderStatus } from '../types/orderTypes';
import { logger } from '../utils/logger';

const pool = new Pool({
  user: 'your-db-user',
  host: 'your-db-host',
  database: 'your-db-name',
  password: 'your-db-password',
  port: 5432,
});

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = validateOrder(req.body);
    if (error) {
      logger.error('Order validation failed', error.details);
      return res.status(400).send({ error: error.details[0].message });
    }

    const order: Order = {
      id: uuidv4(),
      userId: req.user.id,
      items: req.body.items,
      totalAmount: req.body.totalAmount,
      status: OrderStatus.PENDING,
      createdAt: new Date(),
    };

    await pool.query('INSERT INTO Orders (id, userId, items, totalAmount, status, createdAt) VALUES ($1, $2, $3, $4, $5, $6)',
      [order.id, order.userId, JSON.stringify(order.items), order.totalAmount, order.status, order.createdAt]);

    logger.info('Order created successfully', order);
    res.status(201).send(order);
  } catch (err) {
    logger.error('Error creating order', err);
    next(err);
  }
};

export const getOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = validateOrderId(req.params.id);
    if (error) {
      logger.error('Order ID validation failed', error.details);
      return res.status(400).send({ error: error.details[0].message });
    }

    const result = await pool.query('SELECT * FROM Orders WHERE id = $1 AND userId = $2', [req.params.id, req.user.id]);
    if (result.rows.length === 0) {
      return res.status(404).send({ error: 'Order not found' });
    }

    logger.info('Order retrieved successfully', result.rows[0]);
    res.send(result.rows[0]);
  } catch (err) {
    logger.error('Error retrieving order', err);
    next(err);
  }
};

export const updateOrderStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = validateOrderId(req.params.id);
    if (error) {
      logger.error('Order ID validation failed', error.details);
      return res.status(400).send({ error: error.details[0].message });
    }

    const { status } = req.body;
    const result = await pool.query('UPDATE Orders SET status = $1 WHERE id = $2 AND userId = $3 RETURNING *', [status, req.params.id, req.user.id]);
    if (result.rows.length === 0) {
      return res.status(404).send({ error: 'Order not found or user not authorized' });
    }

    logger.info('Order status updated successfully', result.rows[0]);
    res.send(result.rows[0]);
  } catch (err) {
    logger.error('Error updating order status', err);
    next(err);
  }
};

export const deleteOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = validateOrderId(req.params.id);
    if (error) {
      logger.error('Order ID validation failed', error.details);
      return res.status(400).send({ error: error.details[0].message });
    }

    const result = await pool.query('DELETE FROM Orders WHERE id = $1 AND userId = $2 RETURNING *', [req.params.id, req.user.id]);
    if (result.rows.length === 0) {
      return res.status(404).send({ error: 'Order not found or user not authorized' });
    }

    logger.info('Order deleted successfully', result.rows[0]);
    res.send({ message: 'Order deleted successfully' });
  } catch (err) {
    logger.error('Error deleting order', err);
    next(err);
  }
};