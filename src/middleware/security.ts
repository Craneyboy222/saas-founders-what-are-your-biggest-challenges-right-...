import helmet from 'helmet';
import express from 'express';

export const securityMiddleware = () => {
    const app = express();
    app.use(helmet());
    app.use(express.urlencoded({ extended: true }));
    app.use(express.json());
};