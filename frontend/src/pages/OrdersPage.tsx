import React, { useEffect, useState } from 'react';
import { apiRequest } from '../shared/api';
import { Order, OrderStatus } from '../shared/types';

const STATUS_BADGE: Record<OrderStatus, string> = {
  new: 'bg-blue-50 text-blue-600',
  preparing: 'bg-amber-50 text-amber-600',
  delivered: 'bg-emerald-50 text-emerald-600',
  cancelled: 'bg-rose-50 text-rose-600'
};

interface OrdersPageProps {
  searchQuery?: string;
}

export const OrdersPage: React.FC<OrdersPageProps> = ({ searchQuery = '' }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState('');

  const loadOrders = () => {
    apiRequest<Order[]>('/orders')
      .then(setOrders)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load orders'));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (id: number, status: OrderStatus) => {
    try {
      const updated = await apiRequest<Order>(`/orders/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      });
      setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-sedap-dark">Orders</h2>
        <p className="text-sm text-slate-500">Manage customer orders and update their status</p>
      </div>

      {error && <div className="p-3 rounded-xl bg-rose-50 text-rose-600 text-sm">{error}</div>}

      <div className="bg-white/75 backdrop-blur-md rounded-2xl border border-white/50 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 text-xs uppercase text-slate-400 bg-slate-50/60">
              <th className="py-4 px-6">Order ID</th>
              <th className="py-4 px-6">Customer</th>
              <th className="py-4 px-6">Items</th>
              <th className="py-4 px-6">Amount</th>
              <th className="py-4 px-6">Status</th>
              <th className="py-4 px-6">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {orders
              .filter((o) => {
                const q = searchQuery.trim().toLowerCase();
                if (!q) return true;
                return (
                  o.customerName.toLowerCase().includes(q) ||
                  String(o.id).includes(q) ||
                  o.status.toLowerCase().includes(q)
                );
              })
              .map((order) => {
              let items: Array<{ name: string; qty: number }> = [];
              try {
                items = JSON.parse(order.itemsJson);
              } catch {
                items = [];
              }
              return (
                <tr key={order.id} className="hover:bg-slate-50/60">
                  <td className="py-4 px-6 font-semibold text-sedap-dark">#{order.id}</td>
                  <td className="py-4 px-6 font-medium text-slate-700">{order.customerName}</td>
                  <td className="py-4 px-6 text-slate-500">
                    {items.map((i) => `${i.name} x${i.qty}`).join(', ') || '—'}
                  </td>
                  <td className="py-4 px-6 font-semibold text-sedap-dark">
                    ${order.totalAmount.toFixed(2)}
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                        STATUS_BADGE[order.status]
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium bg-white focus:outline-none focus:ring-2 focus:ring-sedap-green/30"
                    >
                      <option value="new">New</option>
                      <option value="preparing">Preparing</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
