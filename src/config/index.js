import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const requiredEnvs = [
  'PORT',
  'NODE_ENV',
  'RATE_LIMIT_WINDOW_MS',
  'RATE_LIMIT_MAX',
  'JWT_SECRET',
  'JWT_EXPIRES_IN',
];

requiredEnvs.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
});

export const config = {
  port: Number(process.env.PORT),
  env: process.env.NODE_ENV,
  rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS),
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX),
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN,
};
