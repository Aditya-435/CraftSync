import axios, { type AxiosError } from 'axios';
import { tokenStorage } from '@/lib/tokenStorage';
import type { ApiEnvelope, FieldError } from '@/types';

export class ApiError extends Error {
  readonly status: number;
  readonly fieldErrors: FieldError[];

  constructor(message: string, status: number, fieldErrors: FieldError[] = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export const UNAUTHORIZED_EVENT = 'craftsync:unauthorized';

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15_000,
});

http.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error: AxiosError<Partial<ApiEnvelope<unknown>>>) => {
    if (error.response) {
      const { status, data } = error.response;
      if (status === 401 && error.config?.headers?.Authorization) {
        window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
      }
      return Promise.reject(
        new ApiError(data?.message ?? `Request failed (${status})`, status, data?.errors ?? []),
      );
    }

    const message =
      error.code === 'ECONNABORTED'
        ? 'The server took too long to respond.'
        : 'Unable to reach the API. Check that the server is running.';
    return Promise.reject(new ApiError(message, 0));
  },
);
