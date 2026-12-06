import { STORAGE_KEYS } from './constants';

export const tokenStorage = {
  get: () => localStorage.getItem(STORAGE_KEYS.token),
  set: (token: string) => localStorage.setItem(STORAGE_KEYS.token, token),
  clear: () => localStorage.removeItem(STORAGE_KEYS.token),
};
