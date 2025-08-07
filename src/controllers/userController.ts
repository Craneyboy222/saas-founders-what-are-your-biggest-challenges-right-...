import { Request, Response } from 'express';
import { validateRegistration, validateLogin } from '../validators/userValidators';
import { registerUser, loginUser } from '../services/userService';
import logger from '../utils/logger';

export const register = async (req: Request, res: Response) => {
  try {
    const { error } = validateRegistration(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const user = await registerUser(req.body);
    return res.status(201).json(user);
  } catch (err) {
    logger.error('Error registering user', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { error } = validateLogin(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const token = await loginUser(req.body);
    return res.status(200).json({ token });
  } catch (err) {
    logger.error('Error logging in user', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};