import clsx from 'clsx';

export function Spinner({ className }: { className?: string }) {
  return (
    <span className={clsx('text-xs font-medium', className)} role="status" aria-live="polite">
      Loading…
    </span>
  );
}
