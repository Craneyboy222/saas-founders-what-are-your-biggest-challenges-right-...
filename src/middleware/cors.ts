import cors from 'cors';

export const corsConfig = () => {
    return cors({
        origin: ['https://yourapp.com', 'https://anotherdomain.com'],
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization']
    });
};