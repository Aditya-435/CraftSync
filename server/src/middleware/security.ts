import type { CorsOptions } from 'cors';
import rateLimit from 'express-rate-limit';
import { env } from '../config/env';

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    const allowed = !origin || env.corsOrigins.includes('*') || env.corsOrigins.includes(origin);
    callback(null, allowed);
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-Id'],
  exposedHeaders: ['X-Request-Id'],
  maxAge: 600,
};

const createLimiter = (limit: number, message: string) =>
  rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { success: false, message },
  });

export const apiLimiter = createLimiter(
  env.RATE_LIMIT_MAX,
  'Too many requests: please slow down and try again shortly',
);
export const authLimiter = createLimiter(
  env.AUTH_RATE_LIMIT_MAX,
  'Too many authentication attempts: please try again later',
);
