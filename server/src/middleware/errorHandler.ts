import type { ErrorRequestHandler, RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { ZodError } from 'zod';
import { env } from '../config/env';
import type { FieldError } from '../types/api';
import { ApiError } from '../utils/ApiError';
import { formatZodError } from './validate';

interface NormalizedError {
  statusCode: number;
  message: string;
  errors?: FieldError[];
}

interface DuplicateKeyError {
  code: 11000;
  keyValue?: Record<string, unknown>;
}

const isDuplicateKeyError = (err: unknown): err is DuplicateKeyError =>
  typeof err === 'object' && err !== null && (err as { code?: unknown }).code === 11000;

const bodyParserErrorType = (err: unknown): string | undefined =>
  typeof err === 'object' && err !== null && typeof (err as { type?: unknown }).type === 'string'
    ? (err as { type: string }).type
    : undefined;

const duplicateKeyMessage = (field: string, value: unknown) =>
  field === 'sku'
    ? `A product with SKU "${String(value)}" already exists`
    : `${field} "${String(value)}" is already in use`;

const normalizeError = (err: unknown): NormalizedError => {
  if (err instanceof ApiError) {
    return { statusCode: err.statusCode, message: err.message, errors: err.errors };
  }

  if (err instanceof ZodError) {
    return { statusCode: 400, message: 'Validation failed', errors: formatZodError(err, 'body') };
  }

  if (err instanceof mongoose.Error.ValidationError) {
    return {
      statusCode: 400,
      message: 'Validation failed',
      errors: Object.values(err.errors).map((e) => ({ field: e.path, message: e.message })),
    };
  }

  if (err instanceof mongoose.Error.CastError) {
    return {
      statusCode: 400,
      message: `Invalid value for "${err.path}"`,
      errors: [{ field: err.path, message: `Invalid ${err.kind}` }],
    };
  }

  if (isDuplicateKeyError(err)) {
    const [field = 'field', value] = Object.entries(err.keyValue ?? {})[0] ?? [];
    const message = duplicateKeyMessage(field, value);
    return { statusCode: 409, message, errors: [{ field, message }] };
  }

  if (err instanceof jwt.TokenExpiredError) {
    return { statusCode: 401, message: 'Your session has expired: please log in again' };
  }

  if (err instanceof jwt.JsonWebTokenError) {
    return { statusCode: 401, message: 'Invalid authentication token' };
  }

  const parserErrorType = bodyParserErrorType(err);
  if (parserErrorType === 'entity.parse.failed') {
    return { statusCode: 400, message: 'Malformed JSON in request body' };
  }
  if (parserErrorType === 'entity.too.large') {
    return { statusCode: 413, message: 'Request body is too large' };
  }

  return {
    statusCode: 500,
    message: env.isProduction || !(err instanceof Error) ? 'Internal server error' : err.message,
  };
};

export const notFoundHandler: RequestHandler = (req, _res, next) => {
  next(ApiError.notFound(`Route ${req.method} ${req.originalUrl} not found`));
};

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }

  const { statusCode, message, errors } = normalizeError(err);

  if (statusCode >= 500) {
    req.log.error({ err }, 'Unhandled error');
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors?.length && { errors }),
  });
};
