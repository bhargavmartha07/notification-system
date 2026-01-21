import { Request, Response, NextFunction } from 'express';
import { config } from '../config';

export const authenticateApiKey = (req: Request, res: Response, next: NextFunction) => {
  const apiKey = req.header('x-api-key');

  if (!apiKey || apiKey !== config.apiKey) {
    return res.status(401).json({
      status: 'error',
      message: 'Unauthorized: Invalid or missing API Key',
    });
  }

  next();
};