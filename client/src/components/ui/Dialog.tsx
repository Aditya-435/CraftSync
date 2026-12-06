import clsx from 'clsx';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useOverlay } from '@/hooks/useOverlay';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  className?: string;
}

export function Dialog({ open, onClose, labelledBy, children, className }: DialogProps) {
  useOverlay(open, onClose);

  return createPortal(
    open ? (
      <div className="fixed inset-0 z-50 grid place-items-center p-4">
        <button
          type="button"
          className="absolute inset-0 h-full w-full cursor-default bg-slate-950/60 backdrop-blur-sm"
          onClick={onClose}
          aria-label="Close dialog"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          className={clsx('surface relative w-full max-w-md rounded-2xl', className)}
        >
          {children}
        </div>
      </div>
    ) : null,
    document.body,
  );
}
