import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Upload, FolderOpen, GitCompare,
  BarChart3, FlaskConical, Settings, ChevronRight,
  Cpu, Bell
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const navItems = [
  { to: '/',           icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/upload',     icon: Upload,          label: 'Upload Code' },
  { to: '/projects',   icon: FolderOpen,      label: 'Projects' },
  { to: '/compare',    icon: GitCompare,       label: 'Clone Viewer' },
  { to: '/analytics',  icon: BarChart3,        label: 'Analytics' },
  { to: '/benchmark',  icon: FlaskConical,     label: 'Benchmark' },
  { to: '/settings',   icon: Settings,         label: 'Settings' },
];

export default function Sidebar() {
  const { notifications, user } = useApp();
  const unread = notifications.length;

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 flex flex-col bg-[#0a1628] border-r border-surface-800 z-40">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-surface-800">
        <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center glow-green-sm flex-shrink-0">
          <Cpu size={16} className="text-surface-950" />
        </div>
        <div>
          <p className="font-display font-700 text-sm text-white leading-none">CloneRadar</p>
          <p className="text-[10px] text-surface-500 mt-0.5">Semantic Detection</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 ${
                isActive
                  ? 'bg-brand-500/15 text-brand-400 font-medium'
                  : 'text-surface-400 hover:text-surface-100 hover:bg-surface-800/60'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={16} className={isActive ? 'text-brand-400' : 'text-surface-500 group-hover:text-surface-300'} />
                <span className="flex-1">{label}</span>
                {label === 'Benchmark' && (
                  <span className="text-[9px] font-mono bg-accent-violet/20 text-accent-violet px-1.5 py-0.5 rounded">NEW</span>
                )}
                {isActive && <ChevronRight size={12} className="text-brand-500" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Notifications badge */}
      <div className="px-3 py-2 border-t border-surface-800">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-surface-400 hover:text-surface-100 hover:bg-surface-800/60 cursor-pointer transition-all">
          <Bell size={16} className="text-surface-500" />
          <span className="flex-1">Alerts</span>
          {unread > 0 && (
            <span className="w-5 h-5 rounded-full bg-brand-500 text-surface-950 text-[10px] font-bold flex items-center justify-center">
              {unread}
            </span>
          )}
        </div>
      </div>

      {/* User */}
      <div className="px-3 py-3 border-t border-surface-800">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-surface-800/40">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-400 to-accent-cyan flex items-center justify-center text-[11px] font-bold text-surface-950 flex-shrink-0">
            {user.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-surface-200 truncate">{user.name}</p>
            <p className="text-[10px] text-surface-500">{user.plan} Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
