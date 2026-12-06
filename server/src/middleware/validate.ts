import type { RequestHandler } from 'express';
import type { ZodError, ZodTypeAny } from 'zod';
import type { FieldError } from '../types/api';
import { ApiError } from '../utils/ApiError';

type RequestPart = 'params' | 'query' | 'body';
type RequestSchemas = Partial<Record<RequestPart, ZodTypeAny>>;

const PARTS: RequestPart[] = ['params', 'query', 'body'];

export const formatZodError = (error: ZodError, part: string): FieldError[] =>
  error.issues.map((issue) => ({
    field: issue.path.length ? issue.path.join('.') : part,
    message: issue.message,
  }));

export const validate =
  (schemas: RequestSchemas): RequestHandler =>
  (req, _res, next) => {
    const errors: FieldError[] = [];

    for (const part of PARTS) {
      const schema = schemas[part];
      if (!schema) continue;

      const result = schema.safeParse(req[part]);
      if (result.success) {
        (req as unknown as Record<RequestPart, unknown>)[part] = result.data;
      } else {
        errors.push(...formatZodError(result.error, part));
      }
    }

    next(errors.length ? ApiError.badRequest('Validation failed', errors) : undefined);
  };
