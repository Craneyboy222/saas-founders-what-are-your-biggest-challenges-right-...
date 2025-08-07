import { Response } from 'express';

export const sendSuccess = (res: Response, message: string, data: any = {}) => {
  return res.status(200).json({
    success: true,
    message,
    data
  });
};

export const sendError = (res: Response, error: Error | string, statusCode: number = 500) => {
  return res.status(statusCode).json({
    success: false,
    message: typeof error === 'string' ? error : error.message
  });
};