import { Router } from 'express';
import { db } from '../db';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();

router.get('/', requireAuth, (_req, res) => {
  const items = db.prepare('SELECT * FROM menu_items ORDER BY id DESC').all();
  res.json(items);
});

router.post('/', requireAuth, (req, res) => {
  const { name, category, price, imageUrl, isAvailable } = req.body as {
    name?: string;
    category?: string;
    price?: number;
    imageUrl?: string;
    isAvailable?: boolean;
  };

  if (!name?.trim() || !category?.trim() || typeof price !== 'number' || price <= 0) {
    res.status(422).json({ error: 'Name, category, and positive price are required' });
    return;
  }

  const result = db
    .prepare(
      'INSERT INTO menu_items (name, category, price, imageUrl, isAvailable) VALUES (?, ?, ?, ?, ?)'
    )
    .run(name.trim(), category.trim(), price, imageUrl || '🍽️', isAvailable === false ? 0 : 1);

  const created = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(created);
});

router.put('/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const { name, category, price, imageUrl, isAvailable } = req.body as {
    name?: string;
    category?: string;
    price?: number;
    imageUrl?: string;
    isAvailable?: boolean;
  };

  if (!name?.trim() || !category?.trim() || typeof price !== 'number' || price <= 0) {
    res.status(422).json({ error: 'Name, category, and positive price are required' });
    return;
  }

  const existing = db.prepare('SELECT id FROM menu_items WHERE id = ?').get(id);
  if (!existing) {
    res.status(404).json({ error: 'Menu item not found' });
    return;
  }

  db.prepare(
    'UPDATE menu_items SET name = ?, category = ?, price = ?, imageUrl = ?, isAvailable = ? WHERE id = ?'
  ).run(name.trim(), category.trim(), price, imageUrl || '🍽️', isAvailable === false ? 0 : 1, id);

  const updated = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(id);
  res.json(updated);
});

router.delete('/:id', requireAuth, requireRole('admin'), (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT id FROM menu_items WHERE id = ?').get(id);
  if (!existing) {
    res.status(404).json({ error: 'Menu item not found' });
    return;
  }

  db.prepare('DELETE FROM menu_items WHERE id = ?').run(id);
  res.json({ deleted: true, id: Number(id) });
});

export default router;
