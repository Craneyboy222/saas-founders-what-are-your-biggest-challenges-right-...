import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';
import { verifyToken } from '../middleware/auth';
import { ProductService } from '../services/ProductService';
import { Product } from '../types';

const router = express.Router();

// Initialize product service
const productService = new ProductService();

// Error handling middleware
function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
}

// Validation middleware
function validateRequest(req: Request, res: Response, next: NextFunction) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

// Route to create a product
router.post(
  '/',
  verifyToken,
  body('name').isString(),
  body('description').isString(),
  body('price').isFloat({ gt: 0 }),
  validateRequest,
  async (req: Request, res: Response) => {
    try {
      const { name, description, price } = req.body;
      const newProduct: Product = {
        id: uuidv4(),
        name,
        description,
        price,
        createdAt: new Date()
      };
      await productService.createProduct(newProduct);
      res.status(201).json(newProduct);
    } catch (error) {
      next(error);
    }
  }
);

// Route to get a product by ID
router.get(
  '/:id',
  verifyToken,
  param('id').isUUID(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const product = await productService.getProductById(id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(200).json(product);
    } catch (error) {
      next(error);
    }
  }
);

// Route to update a product
router.put(
  '/:id',
  verifyToken,
  param('id').isUUID(),
  body('name').optional().isString(),
  body('description').optional().isString(),
  body('price').optional().isFloat({ gt: 0 }),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const updatedProduct = await productService.updateProduct(id, updates);
      if (!updatedProduct) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(200).json(updatedProduct);
    } catch (error) {
      next(error);
    }
  }
);

// Route to delete a product
router.delete(
  '/:id',
  verifyToken,
  param('id').isUUID(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const success = await productService.deleteProduct(id);
      if (!success) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

// Apply error handling middleware
router.use(errorHandler);

export default router;
