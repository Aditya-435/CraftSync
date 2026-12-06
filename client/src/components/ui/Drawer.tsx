import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useOverlay } from '@/hooks/useOverlay';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  children: ReactNode;
}

export function Drawer({ open, onClose, title, subtitle, icon, children }: DrawerProps) {
  useOverlay(open, onClose);

  return createPortal(
    open ? (
      <div className="fixed inset-0 z-50">
        <button
          type="button"
          className="absolute inset-0 h-full w-full cursor-default bg-slate-950/50 backdrop-blur-sm"
          onClick={onClose}
          aria-label="Close panel"
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
          className="surface absolute inset-y-0 right-0 flex w-full max-w-lg flex-col border-y-0 border-r-0 sm:rounded-l-3xl"
        >
          <header className="flex items-start gap-3 border-b border-slate-200 px-6 py-5 dark:border-white/[0.07]">
            {icon}
            <div className="min-w-0 flex-1">
              <h2 id="drawer-title" className="text-lg font-semibold">
                {title}
              </h2>
              {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
            </div>
            <button type="button" onClick={onClose} className="icon-btn -mr-2" aria-label="Close panel">
              <X className="h-5 w-5" />
            </button>
          </header>
          {children}
        </aside>
      </div>
    ) : null,
    document.body,
  );
}
