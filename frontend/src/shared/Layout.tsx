import React from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  UtensilsCrossed,
  Users,
  BarChart3,
  Star,
  LogOut,
  Search,
  Bell
} from 'lucide-react';
import { User } from './types';

export type PageKey = 'dashboard' | 'orders' | 'menu' | 'customers' | 'analytics' | 'reviews';

interface LayoutProps {
  user: User;
  activePage: PageKey;
  onNavigate: (page: PageKey) => void;
  onLogout: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  user,
  activePage,
  onNavigate,
  onLogout,
  searchQuery,
  onSearchChange,
  children
}) => {
  const navItems: Array<{ key: PageKey; label: string; icon: React.ReactNode }> = [
    { key: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { key: 'orders', label: 'Order List', icon: <ShoppingBag className="w-5 h-5" /> },
    { key: 'menu', label: 'Menu', icon: <UtensilsCrossed className="w-5 h-5" /> },
    { key: 'customers', label: 'Customers', icon: <Users className="w-5 h-5" /> },
    { key: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> },
    { key: 'reviews', label: 'Reviews', icon: <Star className="w-5 h-5" /> }
  ];

  return (
    <div
      className="min-h-screen flex bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80')"
      }}
    >
      <div className="absolute inset-0 bg-slate-900/25 pointer-events-none" />
      {/* Sidebar */}
      <aside className="w-64 bg-white/80 backdrop-blur-md border-r border-white/40 flex flex-col justify-between p-6 relative z-20">
        <div>
          <div className="flex items-center gap-2 mb-10">
            <span className="text-3xl font-extrabold text-sedap-dark tracking-tight">
              Sedap<span className="text-sedap-green">.</span>
            </span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 px-3">
            Modern Admin
          </p>
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const active = activePage === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => onNavigate(item.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                    active
                      ? 'bg-sedap-greenLight text-sedap-green font-semibold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-50 transition"
        >
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative z-10">
        <header className="relative z-10 h-20 bg-white/80 backdrop-blur-md border-b border-white/40 px-8 flex items-center justify-between">
          <div className="relative w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search orders or dishes..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sedap-green/30"
            />
          </div>

          <div className="flex items-center gap-5">
            <button className="relative p-2.5 rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100">
              <Bell className="w-5 h-5" />
              <span className="w-2 h-2 bg-sedap-green rounded-full absolute top-2 right-2" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-semibold text-sedap-dark">{user.name}</p>
                <p className="text-xs text-slate-400 capitalize">{user.role}</p>
              </div>
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&q=80"
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover border border-slate-200"
              />
            </div>
          </div>
        </header>

        <main className="relative z-10 p-8 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};
