import type { ReactNode } from 'react';

interface StatePanelProps {
  variant: 'empty' | 'no-results' | 'error';
  title: string;
  description: string;
  action?: ReactNode;
}

export function StatePanel({ variant, title, description, action }: StatePanelProps) {
  return (
    <div
      className="glass flex flex-col items-center px-6 py-12 text-center"
      role={variant === 'error' ? 'alert' : 'status'}
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
