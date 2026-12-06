import type { HydratedDocument } from 'mongoose';
import type { IUser } from '../models/User';
import { userRepository } from '../repositories/user.repository';
import type { AuthUser } from '../types/auth';
import { ApiError } from '../utils/ApiError';
import { signToken, verifyToken } from '../utils/jwt';
import type { LoginInput, RegisterInput } from '../validators/auth.validator';

const toAuthUser = (user: HydratedDocument<IUser>): AuthUser => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const issueSession = (user: HydratedDocument<IUser>) => ({
  user: toAuthUser(user),
  token: signToken({ sub: user.id, role: user.role }),
});

export const authService = {
  async register({ name, email, password }: RegisterInput) {
    if (await userRepository.findByEmail(email)) {
      throw ApiError.conflict('An account with this email already exists', [
        { field: 'email', message: 'Email is already registered' },
      ]);
    }
    const user = await userRepository.create({ name, email, password, role: 'user' });
    return issueSession(user);
  },

  async login({ email, password }: LoginInput) {
    const user = await userRepository.findByEmailWithPassword(email);
    if (!user || !(await user.comparePassword(password))) {
      throw ApiError.unauthorized('Invalid email or password');
    }
    return issueSession(user);
  },

  async authenticate(token: string): Promise<AuthUser> {
    const { sub } = verifyToken(token);
    const user = await userRepository.findById(sub);
    if (!user) throw ApiError.unauthorized('The account for this session no longer exists');
    return toAuthUser(user);
  },
};
