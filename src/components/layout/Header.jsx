import { Search, Bell } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLocation } from 'react-router-dom';

const titles = {
  '/':          'Dashboard',
  '/upload':    'Upload Code',
  '/projects':  'Projects',
  '/compare':   'Clone Viewer',
  '/analytics': 'Analytics',
  '/benchmark': 'Benchmark',
  '/settings':  'Settings',
};

export default function Header() {
  const { notifications } = useApp();
  const { pathname } = useLocation();
  const title = titles[pathname] ?? 'CloneRadar';

  return (
    <header className="sticky top-0 z-30 flex items-center gap-4 h-14 px-6 bg-[#080f1d]/90 backdrop-blur border-b border-surface-800">
      <div className="flex-1">
        <h1 className="font-display text-base font-600 text-white">{title}</h1>
      </div>

      {/* Search */}
      <div className="relative hidden md:flex items-center">
        <Search size={14} className="absolute left-3 text-surface-500 pointer-events-none" />
        <input
          type="text"
          placeholder="Search projects, clones..."
          className="pl-9 pr-4 py-1.5 bg-surface-800/60 border border-surface-700 rounded-lg text-sm text-surface-300 placeholder-surface-600 focus:outline-none focus:border-brand-500/60 w-56 transition-all"
        />
      </div>

      {/* Notifications */}
      <button className="relative p-2 rounded-lg hover:bg-surface-800 transition-colors">
        <Bell size={16} className="text-surface-400" />
        {notifications.length > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full" />
        )}
      </button>
    </header>
  );
}
