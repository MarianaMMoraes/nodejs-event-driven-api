import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import { config } from './config/index.js';
import orderRoutes from './routes/orderRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { authenticate } from './middlewares/authMiddleware.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { healthCheck } from './middlewares/healthCheck.js';
import { requestLogger } from './middlewares/requestLogger.js';
import { swaggerSpec } from './docs/swagger.js';
import logger from './utils/logger.js';

const app = express();

app.disable('x-powered-by');
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());
app.use(requestLogger);

const limiter = rateLimit({
  windowMs: config.rateLimitWindowMs,
  max: config.rateLimitMax,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests, please try again later.' },
});

app.use(limiter);

app.use('/api/v1/health', healthCheck);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/orders', authenticate, orderRoutes);
app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found', path: req.originalUrl });
});

app.use(errorHandler);

app.on('error', (error) => {
  logger.error('Unexpected app error: %o', error);
});

export default app;
