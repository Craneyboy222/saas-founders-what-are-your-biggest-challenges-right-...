import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Pool } from 'pg';
import { validationResult, body } from 'express-validator';
import { logger } from '../utils/logger';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

const jwtSecret = process.env.JWT_SECRET || 'your_jwt_secret';

interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const userId = uuidv4();

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const queryText = 'INSERT INTO Users(id, name, email, passwordHash, createdAt) VALUES($1, $2, $3, $4, NOW()) RETURNING *';
      const result = await client.query(queryText, [userId, name, email, passwordHash]);
      await client.query('COMMIT');
      res.status(201).json(result.rows[0]);
    } catch (err) {
      await client.query('ROLLBACK');
      logger.error('Error registering user:', err);
      res.status(500).json({ error: 'Internal Server Error' });
    } finally {
      client.release();
    }
  } catch (err) {
    logger.error('Unexpected error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    const client = await pool.connect();
    try {
      const queryText = 'SELECT * FROM Users WHERE email = $1';
      const result = await client.query(queryText, [email]);

      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid Credentials' });
      }

      const user: User = result.rows[0];
      const isMatch = await bcrypt.compare(password, user.passwordHash);

      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid Credentials' });
      }

      const token = jwt.sign({ userId: user.id }, jwtSecret, { expiresIn: '1h' });
      res.status(200).json({ token });
    } catch (err) {
      logger.error('Error logging in user:', err);
      res.status(500).json({ error: 'Internal Server Error' });
    } finally {
      client.release();
    }
  } catch (err) {
    logger.error('Unexpected error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const validateRegister = [
  body('name').isString().withMessage('Name must be a string'),
  body('email').isEmail().withMessage('Email must be valid'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
];

export const validateLogin = [
  body('email').isEmail().withMessage('Email must be valid'),
  body('password').exists().withMessage('Password is required')
];