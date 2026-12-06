import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { authApi } from '@/api/auth';
import { UNAUTHORIZED_EVENT } from '@/api/http';
import type { LoginValues, RegisterValues } from '@/lib/schemas';
import { tokenStorage } from '@/lib/tokenStorage';
import type { AuthSession, User } from '@/types';
import { useToast } from './ToastContext';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isRestoring: boolean;
  login: (credentials: LoginValues) => Promise<User>;
  register: (input: RegisterValues) => Promise<User>;
  logout: () => void;
  isLoginOpen: boolean;
  openLogin: () => void;
  closeLogin: () => void;
  requireAuth: (action: () => void) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const toast = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [isRestoring, setIsRestoring] = useState(() => Boolean(tokenStorage.get()));
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  useEffect(() => {
    if (!tokenStorage.get()) return;
    authApi
      .me()
      .then(setUser)
      .catch(() => tokenStorage.clear())
      .finally(() => setIsRestoring(false));
  }, []);

  useEffect(() => {
    const onUnauthorized = () => {
      tokenStorage.clear();
      if (user) toast.info('Session expired', 'Please sign in again to continue editing.');
      setUser(null);
    };
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
  }, [user, toast]);

  const startSession = useCallback((session: AuthSession) => {
    tokenStorage.set(session.token);
    setUser(session.user);
    return session.user;
  }, []);

  const login = useCallback(
    async (credentials: LoginValues) => startSession(await authApi.login(credentials)),
    [startSession],
  );
  const register = useCallback(
    async (input: RegisterValues) => startSession(await authApi.register(input)),
    [startSession],
  );

  const logout = useCallback(() => {
    tokenStorage.clear();
    setUser(null);
    toast.info('Signed out', 'You are now browsing in read-only mode.');
  }, [toast]);

  const openLogin = useCallback(() => setIsLoginOpen(true), []);
  const closeLogin = useCallback(() => setIsLoginOpen(false), []);

  const requireAuth = useCallback(
    (action: () => void) => {
      if (user) {
        action();
        return;
      }
      toast.info('Sign in required', 'Log in to add, edit or delete products.');
      setIsLoginOpen(true);
    },
    [user, toast],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isRestoring,
      login,
      register,
      logout,
      isLoginOpen,
      openLogin,
      closeLogin,
      requireAuth,
    }),
    [user, isRestoring, login, register, logout, isLoginOpen, openLogin, closeLogin, requireAuth],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
