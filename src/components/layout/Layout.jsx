import Sidebar from './Sidebar';
import Header from './Header';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-[#080f1d]">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-60 min-h-screen">
        <Header />
        <main className="flex-1 p-6 bg-grid">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
