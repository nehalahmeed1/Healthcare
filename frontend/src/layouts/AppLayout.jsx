import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { TopNav } from '../components/TopNav';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-hospital-bg px-6 py-6">
      <TopNav />
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
