import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Spinner } from '@/components/feedback/Spinner';
import { Dialog } from '@/components/ui/Dialog';
import { Field } from '@/components/ui/Field';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { DEMO_CREDENTIALS } from '@/lib/constants';
import { loginSchema, registerSchema, type RegisterValues } from '@/lib/schemas';

type Mode = 'login' | 'register';

function AuthForm({ mode, onDone }: { mode: Mode; onDone: () => void }) {
  const { login, register: registerAccount } = useAuth();
  const toast = useToast();
  const isRegister = mode === 'register';

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(isRegister ? registerSchema : loginSchema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const [isDemoLoading, setIsDemoLoading] = useState(false);

  const authenticate = async (action: () => Promise<{ name: string }>) => {
    try {
      const user = await action();
      toast.success(isRegister ? 'Account created' : 'Welcome back', `Signed in as ${user.name}.`);
      onDone();
    } catch (error) {
      const message = (error as Error).message;
      setError('root', { message });
      toast.error('Authentication failed', message);
    }
  };

  const submit = handleSubmit((values) =>
    authenticate(() => (isRegister ? registerAccount(values) : login(values))),
  );

  const loginAsDemo = async () => {
    setIsDemoLoading(true);
    await authenticate(() => login(DEMO_CREDENTIALS));
    setIsDemoLoading(false);
  };

  const busy = isSubmitting || isDemoLoading;

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {isRegister && (
        <Field label="Name" htmlFor="auth-name" error={errors.name?.message} required>
          <input id="auth-name" className="input" autoComplete="name" aria-invalid={Boolean(errors.name)} {...register('name')} />
        </Field>
      )}
      <Field label="Email" htmlFor="auth-email" error={errors.email?.message} required>
        <input
          id="auth-email"
          type="email"
          className="input"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          {...register('email')}
        />
      </Field>
      <Field label="Password" htmlFor="auth-password" error={errors.password?.message} required>
        <input
          id="auth-password"
          type="password"
          className="input"
          autoComplete={isRegister ? 'new-password' : 'current-password'}
          aria-invalid={Boolean(errors.password)}
          {...register('password')}
        />
      </Field>

      {errors.root?.message && (
        <p role="alert" className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-600 dark:text-rose-400">
          {errors.root.message}
        </p>
      )}

      <button type="submit" className="btn-primary w-full" disabled={busy}>
        {isSubmitting ? <Spinner /> : null}
        {isRegister ? 'Create account' : 'Sign in'}
      </button>

      {!isRegister && (
        <>
          <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-slate-400">
            <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" /> or <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
          </div>
          <button type="button" onClick={loginAsDemo} className="btn-secondary w-full" disabled={busy}>
            {isDemoLoading ? <Spinner /> : null}
            One-click demo admin login
          </button>
          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono">{DEMO_CREDENTIALS.email}</span> ·{' '}
            <span className="font-mono">{DEMO_CREDENTIALS.password}</span>
          </p>
        </>
      )}
    </form>
  );
}

export function LoginDialog() {
  const { isLoginOpen, closeLogin } = useAuth();
  const [mode, setMode] = useState<Mode>('login');

  return (
    <Dialog open={isLoginOpen} onClose={closeLogin} labelledBy="auth-title">
      <div className="p-6 sm:p-8">
        <div className="mb-6 text-center">
          <h2 id="auth-title" className="text-xl font-semibold">
            {mode === 'login' ? 'Sign in to manage inventory' : 'Create your account'}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Browsing is open to everyone; changes require an account.
          </p>
        </div>

        <AuthForm key={mode} mode={mode} onDone={closeLogin} />

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {mode === 'login' ? 'No account yet?' : 'Already registered?'}{' '}
          <button
            type="button"
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            {mode === 'login' ? 'Create one' : 'Sign in'}
          </button>
        </p>
      </div>
    </Dialog>
  );
}
