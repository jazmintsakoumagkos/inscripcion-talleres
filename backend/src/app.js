import express from 'express';
import tallerRoutes from './routes/tallerRoutes.js';
import { errorHandler, notFound } from './middlewares/errorHandler.js';
import { corsMiddleware } from './middlewares/cors.js';

export const app = express();
app.use(corsMiddleware);
app.use(express.json({ limit: '100kb' }));
app.use('/api/talleres', tallerRoutes);
app.use(notFound);
app.use(errorHandler);
