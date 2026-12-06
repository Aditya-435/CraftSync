import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../config/env';
import { USER_ROLES, type UserRole } from '../types/auth';

export interface TokenPayload {
  sub: string;
  role: UserRole;
}

const ALGORITHM = 'HS256';

export const signToken = (payload: TokenPayload): string =>
  jwt.sign(payload, env.JWT_SECRET, {
    algorithm: ALGORITHM,
    expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
  });

export const verifyToken = (token: string): TokenPayload => {
  const decoded = jwt.verify(token, env.JWT_SECRET, { algorithms: [ALGORITHM] });

  if (
    typeof decoded === 'string' ||
    typeof decoded.sub !== 'string' ||
    !USER_ROLES.includes(decoded.role as UserRole)
  ) {
    throw new jwt.JsonWebTokenError('Malformed token payload');
  }

  return { sub: decoded.sub, role: decoded.role as UserRole };
};
