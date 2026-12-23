import React, { useEffect, useState } from 'react';
import { ShoppingBag, DollarSign, Utensils, CheckCircle2, TrendingUp, Flame } from 'lucide-react';
import { apiRequest } from '../shared/api';
import { DashboardStats, Order } from '../shared/types';

export const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      apiRequest<DashboardStats>('/dashboard/stats'),
      apiRequest<Order[]>('/orders')
    ])
      .then(([statsData, ordersData]) => {
        setStats(statsData);
        setRecentOrders(ordersData.slice(0, 5));
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load stats'));
  }, []);

  if (error) {
    return <div className="p-4 rounded-xl bg-rose-50 text-rose-600">{error}</div>;
  }

  if (!stats) {
    return <div className="text-slate-500">Loading dashboard...</div>;
  }

  const maxOrders = Math.max(...stats.weeklyChart.map((d) => d.orders), 1);

  const cards = [
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      trend: '+12% (30 days)',
      icon: <ShoppingBag className="w-6 h-6 text-sedap-green" />,
      bg: 'bg-sedap-greenLight'
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toFixed(2)}`,
      trend: '+18% (30 days)',
      icon: <DollarSign className="w-6 h-6 text-amber-500" />,
      bg: 'bg-amber-50'
    },
    {
      title: 'Active Menu',
      value: stats.totalMenu,
      trend: '+4 new dishes',
      icon: <Utensils className="w-6 h-6 text-indigo-500" />,
      bg: 'bg-indigo-50'
    },
    {
      title: 'Delivered',
      value: stats.deliveredOrders,
      trend: '94% on time',
      icon: <CheckCircle2 className="w-6 h-6 text-emerald-600" />,
      bg: 'bg-emerald-50'
    }
  ];

  const trendingMenus = [
    {
      name: 'Spicy Mozzarella Pizza',
      orders: 128,
      price: '$14.50',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&q=80'
    },
    {
      name: 'Truffle Pasta Alfredo',
      orders: 94,
      price: '$16.00',
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=200&q=80'
    },
    {
      name: 'Classic Beef Burger',
      orders: 86,
      price: '$11.00',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80'
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold text-sedap-dark">Dashboard</h2>
        <p className="text-sm text-slate-500">Hi, welcome back to Sedap Admin!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex items-center gap-4"
          >
            <div className={`w-14 h-14 rounded-2xl ${card.bg} flex items-center justify-center shrink-0`}>
              {card.icon}
            </div>
            <div>
              <p className="text-2xl font-extrabold text-sedap-dark">{card.value}</p>
              <p className="text-sm text-slate-500">{card.title}</p>
              <p className="text-xs font-semibold text-sedap-green flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" />
                {card.trend}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Orders Chart */}
        <div className="lg:col-span-2 bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-sedap-dark">Weekly Orders Overview</h3>
              <p className="text-xs text-slate-400">Hover bars to see daily volume</p>
            </div>
          </div>

          <div className="h-56 flex items-end justify-between gap-4 pt-4">
            {stats.weeklyChart.map((item) => {
              const heightPct = Math.round((item.orders / maxOrders) * 100);
              return (
                <div key={item.day} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-xs font-bold text-sedap-green opacity-0 group-hover:opacity-100 transition">
                    {item.orders}
                  </span>
                  <div className="w-full max-w-[44px] h-40 bg-slate-100 rounded-xl flex items-end overflow-hidden">
                    <div
                      className="w-full bg-sedap-green group-hover:bg-emerald-600 rounded-xl transition-all duration-300"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-500">{item.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trending Menus */}
        <div className="bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-bold text-sedap-dark">Trending Menus</h3>
              <p className="text-xs text-slate-400">Most ordered this week</p>
            </div>
            <Flame className="w-5 h-5 text-amber-500" />
          </div>

          <div className="space-y-4">
            {trendingMenus.map((dish, idx) => (
              <div
                key={dish.name}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50/70 hover:bg-sedap-greenLight/50 transition"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-400 w-4">#{idx + 1}</span>
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-11 h-11 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <p className="text-sm font-bold text-sedap-dark">{dish.name}</p>
                    <p className="text-xs text-slate-400">{dish.orders} orders</p>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-sedap-green">{dish.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Orders + Status Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-sm">
          <h3 className="text-lg font-bold text-sedap-dark mb-1">Recent Orders</h3>
          <p className="text-xs text-slate-400 mb-4">Latest incoming and completed orders</p>
          <div className="divide-y divide-slate-100">
            {recentOrders.map((order) => (
              <div key={order.id} className="py-3 flex items-center justify-between text-sm">
                <div>
                  <p className="font-bold text-sedap-dark">
                    #{order.id} · {order.customerName}
                  </p>
                  <p className="text-xs text-slate-400">{order.createdAt}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-sedap-dark">
                    ${order.totalAmount.toFixed(2)}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold capitalize bg-sedap-greenLight text-sedap-green">
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-sm">
          <h3 className="text-lg font-bold text-sedap-dark mb-1">Order Summary</h3>
          <p className="text-xs text-slate-400 mb-4">Current kitchen & delivery pipeline</p>
          <div className="space-y-4">
            {[
              { label: 'Delivered', pct: 65, color: 'bg-sedap-green' },
              { label: 'Preparing', pct: 20, color: 'bg-amber-400' },
              { label: 'New', pct: 10, color: 'bg-blue-500' },
              { label: 'Cancelled', pct: 5, color: 'bg-rose-400' }
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-600">{row.label}</span>
                  <span className="text-sedap-dark">{row.pct}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${row.color} rounded-full`} style={{ width: `${row.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
