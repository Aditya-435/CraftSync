import type { LoginValues, RegisterValues } from '@/lib/schemas';
import type { ApiEnvelope, AuthSession, User } from '@/types';
import { http } from './http';

export const authApi = {
  async login(credentials: LoginValues) {
    const { data } = await http.post<ApiEnvelope<AuthSession>>('/auth/login', credentials);
    return data.data;
  },

  async register(input: RegisterValues) {
    const { data } = await http.post<ApiEnvelope<AuthSession>>('/auth/register', input);
    return data.data;
  },

  async me() {
    const { data } = await http.get<ApiEnvelope<User>>('/auth/me');
    return data.data;
  },
};

