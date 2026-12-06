import '../types/express';
import { authService } from '../services/auth.service';
import { ApiError } from '../utils/ApiError';
import { asyncHandler } from '../utils/asyncHandler';

export const requireAuth = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    throw ApiError.unauthorized('Authentication required: log in to modify products');
  }

  req.user = await authService.authenticate(header.slice('Bearer '.length).trim());
  next();
});
