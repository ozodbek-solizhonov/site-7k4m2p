import { Router } from 'express';
import { db } from '../db';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.get('/stats', requireAuth, (_req, res) => {
  const totalOrders = (db.prepare('SELECT COUNT(*) as count FROM orders').get() as { count: number }).count;
  const totalRevenue = (
    db
      .prepare("SELECT COALESCE(SUM(totalAmount), 0) as total FROM orders WHERE status != 'cancelled'")
      .get() as { total: number }
  ).total;
  const totalMenu = (
    db.prepare('SELECT COUNT(*) as count FROM menu_items WHERE isAvailable = 1').get() as { count: number }
  ).count;
  const deliveredOrders = (
    db.prepare("SELECT COUNT(*) as count FROM orders WHERE status = 'delivered'").get() as { count: number }
  ).count;

  const weeklyChart = [
    { day: 'Mon', orders: 18, revenue: 320 },
    { day: 'Tue', orders: 24, revenue: 410 },
    { day: 'Wed', orders: 21, revenue: 380 },
    { day: 'Thu', orders: 30, revenue: 540 },
    { day: 'Fri', orders: 42, revenue: 790 },
    { day: 'Sat', orders: 51, revenue: 960 },
    { day: 'Sun', orders: 38, revenue: 710 }
  ];

  res.json({
    totalOrders,
    totalRevenue: Number(totalRevenue.toFixed(2)),
    totalMenu,
    deliveredOrders,
    weeklyChart
  });
});

export default router;
