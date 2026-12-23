import React, { useEffect, useState } from 'react';
import { Layout, PageKey } from './shared/Layout';
import { apiRequest } from './shared/api';
import { User } from './shared/types';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { OrdersPage } from './pages/OrdersPage';
import { MenuPage } from './pages/MenuPage';
import { CustomersPage } from './pages/CustomersPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ReviewsPage } from './pages/ReviewsPage';

export function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState<PageKey>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('sedap_token');
    if (!token) {
      setChecking(false);
      return;
    }
    apiRequest<{ user: User }>('/auth/me')
      .then((res) => setUser(res.user))
      .catch(() => localStorage.removeItem('sedap_token'))
      .finally(() => setChecking(false));
  }, []);

  const handleLogin = (loggedUser: User, token: string) => {
    localStorage.setItem('sedap_token', token);
    setUser(loggedUser);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('sedap_token');
    setUser(null);
  };

  if (checking) {
    return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading...</div>;
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <Layout
      user={user}
      activePage={activePage}
      onNavigate={setActivePage}
      onLogout={handleLogout}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      {activePage === 'dashboard' && <DashboardPage />}
      {activePage === 'orders' && <OrdersPage searchQuery={searchQuery} />}
      {activePage === 'menu' && <MenuPage user={user} searchQuery={searchQuery} />}
      {activePage === 'customers' && <CustomersPage searchQuery={searchQuery} />}
      {activePage === 'analytics' && <AnalyticsPage />}
      {activePage === 'reviews' && <ReviewsPage />}
    </Layout>
  );
}

export default App;
