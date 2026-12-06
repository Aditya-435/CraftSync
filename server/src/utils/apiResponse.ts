import type { Response } from 'express';
import type { ApiResponse } from '../types/api';

interface SuccessOptions {
  message?: string;
  meta?: Record<string, unknown>;
}

export const sendSuccess = <T>(
  res: Response,
  statusCode: number,
  data: T,
  { message, meta }: SuccessOptions = {},
): Response<ApiResponse<T>> =>
  res.status(statusCode).json({
    success: true,
    ...(message && { message }),
    data,
    ...(meta && { meta }),
  });
