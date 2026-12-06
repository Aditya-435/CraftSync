import { LoginDialog } from '@/components/auth/LoginDialog';
import { Navbar } from '@/components/layout/Navbar';
import { InventoryPage } from '@/pages/InventoryPage';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <InventoryPage />
      <LoginDialog />
    </div>
  );
}
