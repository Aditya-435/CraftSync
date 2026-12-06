import { LogIn, LogOut, Moon, Sun } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="icon-btn"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

function UserMenu() {
  const { user, isRestoring, openLogin, logout } = useAuth();

  if (isRestoring) return <div className="skeleton h-9 w-20 rounded-md" />;

  if (!user) {
    return (
      <button type="button" onClick={openLogin} className="btn-primary">
        <LogIn className="h-4 w-4" /> Sign in
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="hidden text-sm text-slate-700 sm:inline dark:text-slate-200">{user.name}</span>
      <button type="button" onClick={logout} className="icon-btn" aria-label="Sign out" title="Sign out">
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
}

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white dark:border-white/10 dark:bg-obsidian-900">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-end gap-2 px-4 sm:px-6">
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}
