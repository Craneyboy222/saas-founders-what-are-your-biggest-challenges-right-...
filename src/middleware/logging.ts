import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

export function loggingMiddleware(req: Request, res: Response, next: NextFunction) {
  return morgan('combined')(req, res, next);
}