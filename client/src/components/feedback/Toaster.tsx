import clsx from 'clsx';
import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useEffect } from 'react';

export type ToastVariant = 'success' | 'error' | 'info';

export interface Toast {
  id: number;
  variant: ToastVariant;
  title: string;
  description?: string;
}

const DURATION_MS = 4500;

const VARIANTS = {
  success: { icon: CheckCircle2, accent: 'text-emerald-500' },
  error: { icon: XCircle, accent: 'text-rose-500' },
  info: { icon: Info, accent: 'text-indigo-500 dark:text-indigo-400' },
} as const;

function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: (id: number) => void }) {
  const { icon: Icon, accent } = VARIANTS[toast.variant];

  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(toast.id), DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <li
      role={toast.variant === 'error' ? 'alert' : 'status'}
      className="surface pointer-events-auto relative w-full rounded-xl sm:w-96"
    >
      <div className="flex items-start gap-3 p-4 pr-10">
        <Icon className={clsx('mt-0.5 h-5 w-5 shrink-0', accent)} aria-hidden />
        <div className="min-w-0">
          <p className="text-sm font-semibold">{toast.title}</p>
          {toast.description && (
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{toast.description}</p>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="absolute right-2 top-2 rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </li>
  );
}

export function Toaster({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: number) => void }) {
  return (
    <ol
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex flex-col items-end gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </ol>
  );
}
