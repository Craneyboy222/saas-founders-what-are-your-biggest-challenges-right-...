import express from 'express';
import { cacheGet, cacheSet } from '../services/cache';

const cacheMiddleware = (ttl: number) => {
  return async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const key = req.originalUrl || req.url;
    const cachedResponse = await cacheGet(key);
    if (cachedResponse) {
      return res.send(cachedResponse);
    } else {
      res.sendResponse = res.send;
      res.send = (body: any) => {
        cacheSet(key, body, ttl);
        res.sendResponse(body);
      };
      next();
    }
  };
};

export default cacheMiddleware;