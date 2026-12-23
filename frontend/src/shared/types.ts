export type UserRole = 'admin' | 'manager';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
  isAvailable: number;
  createdAt: string;
}

export type OrderStatus = 'new' | 'preparing' | 'delivered' | 'cancelled';

export interface Order {
  id: number;
  customerName: string;
  totalAmount: number;
  status: OrderStatus;
  itemsJson: string;
  createdAt: string;
}

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  totalMenu: number;
  deliveredOrders: number;
  weeklyChart: Array<{
    day: string;
    orders: number;
    revenue: number;
  }>;
}
