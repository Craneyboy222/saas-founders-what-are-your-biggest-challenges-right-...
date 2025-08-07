import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Pool } from 'pg';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';

const pool = new Pool({
  user: 'your_db_user',
  host: 'localhost',
  database: 'your_db_name',
  password: 'your_db_password',
  port: 5432,
});

const secretKey = 'your_jwt_secret_key';

// User registration
export const registerUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);
  const userId = uuidv4();

  try {
    const result = await pool.query(
      'INSERT INTO Users (id, name, email, passwordHash, createdAt) VALUES ($1, $2, $3, $4, NOW()) RETURNING *',
      [userId, name, email, hashedPassword]
    );

    const token = jwt.sign({ userId: result.rows[0].id }, secretKey, { expiresIn: '1h' });

    res.status(201).json({ token, user: result.rows[0] });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// User authentication
export const loginUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const result = await pool.query('SELECT * FROM Users WHERE email = $1', [email]);

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = result.rows[0];

    const isPasswordValid = await bcrypt.compare(password, user.passwordhash);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user.id }, secretKey, { expiresIn: '1h' });

    res.status(200).json({ token, user });
  } catch (error) {
    console.error('Error logging in user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Fetch customers
export const getCustomers = async (req: Request, res: Response) => {
  try {
    const userId = req.user as string;
    const result = await pool.query('SELECT * FROM Customers WHERE userId = $1', [userId]);

    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Create a new campaign
export const createCampaign = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const userId = req.user as string;
  const { name, description, segment } = req.body;
  const campaignId = uuidv4();

  try {
    const result = await pool.query(
      'INSERT INTO Campaigns (id, userId, name, description, segment, status, createdAt) VALUES ($1, $2, $3, $4, $5, $6, NOW()) RETURNING *',
      [campaignId, userId, name, description, segment, 'active']
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating campaign:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Fetch campaign details
export const getCampaignDetails = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user as string;
    const result = await pool.query('SELECT * FROM Campaigns WHERE id = $1 AND userId = $2', [id, userId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Campaign not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching campaign details:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Fetch analytics data
export const getAnalytics = async (req: Request, res: Response) => {
  try {
    const userId = req.user as string;
    const result = await pool.query('SELECT * FROM Analytics WHERE userId = $1', [userId]);

    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Add a new integration
export const addIntegration = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const userId = req.user as string;
  const { platform, apiKey } = req.body;
  const integrationId = uuidv4();

  try {
    const result = await pool.query(
      'INSERT INTO Integrations (id, userId, platform, apiKey, createdAt) VALUES ($1, $2, $3, $4, NOW()) RETURNING *',
      [integrationId, userId, platform, apiKey]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error adding integration:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// List all integrations
export const listIntegrations = async (req: Request, res: Response) => {
  try {
    const userId = req.user as string;
    const result = await pool.query('SELECT * FROM Integrations WHERE userId = $1', [userId]);

    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error listing integrations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};