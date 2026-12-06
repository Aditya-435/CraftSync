import type { Request, Response } from 'express';
import '../types/express';
import { authService } from '../services/auth.service';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const register = asyncHandler(async (req, res) => {
  const session = await authService.register(req.body);
  sendSuccess(res, 201, session, { message: 'Account created successfully' });
});

export const login = asyncHandler(async (req, res) => {
  const session = await authService.login(req.body);
  sendSuccess(res, 200, session, { message: 'Logged in successfully' });
});

export const getCurrentUser = (req: Request, res: Response) => {
  sendSuccess(res, 200, req.user);
};
