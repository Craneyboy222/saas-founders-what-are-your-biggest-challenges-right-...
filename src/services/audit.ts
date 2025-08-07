import { Request } from 'express';

export const logSecurityEvent = (req: Request, event: string, details: any) => {
    console.log(`[${new Date().toISOString()}] ${event}:`, details);
    // Ideally, log to a persistent store
};