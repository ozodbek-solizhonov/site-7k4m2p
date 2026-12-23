import { Router } from 'express';
import { db } from '../db';
import { requireAuth } from '../middleware/auth';

const router = Router();
const VALID_STATUSES = ['new', 'preparing', 'delivered', 'cancelled'] as const;

router.get('/', requireAuth, (_req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY id DESC').all();
  res.json(orders);
});

router.patch('/:id/status', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body as { status?: string };

  if (!status || !VALID_STATUSES.includes(status as (typeof VALID_STATUSES)[number])) {
    res.status(422).json({ error: 'Invalid order status' });
    return;
  }

  const existing = db.prepare('SELECT id FROM orders WHERE id = ?').get(id);
  if (!existing) {
    res.status(404).json({ error: 'Order not found' });
    return;
  }

  db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, id);
  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
  res.json(updated);
});

export default router;
