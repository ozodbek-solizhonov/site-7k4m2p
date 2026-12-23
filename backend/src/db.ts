import { DatabaseSync } from 'node:sqlite';
import bcrypt from 'bcryptjs';
import path from 'path';

const dbPath = path.join(__dirname, '..', 'sedap.db');
export const db = new DatabaseSync(dbPath);

db.exec('PRAGMA journal_mode = WAL;');

export function initDb(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      passwordHash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('admin', 'manager')),
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS menu_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price REAL NOT NULL CHECK(price > 0),
      imageUrl TEXT NOT NULL DEFAULT '',
      isAvailable INTEGER NOT NULL DEFAULT 1,
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customerName TEXT NOT NULL,
      totalAmount REAL NOT NULL CHECK(totalAmount >= 0),
      status TEXT NOT NULL CHECK(status IN ('new', 'preparing', 'delivered', 'cancelled')),
      itemsJson TEXT NOT NULL DEFAULT '[]',
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get() as { count: number };
  if (userCount.count === 0) {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminEmail || !adminPassword) {
      throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set before starting the server.');
    }

    const insertUser = db.prepare(
      'INSERT INTO users (name, email, passwordHash, role) VALUES (?, ?, ?, ?)'
    );
    insertUser.run(
      process.env.ADMIN_NAME || 'Admin User',
      adminEmail,
      bcrypt.hashSync(adminPassword, 10),
      'admin'
    );
  }

  const menuCount = db.prepare('SELECT COUNT(*) as count FROM menu_items').get() as { count: number };
  if (menuCount.count < 10) {
    db.prepare('DELETE FROM menu_items').run();
    const insertMenu = db.prepare(
      'INSERT INTO menu_items (name, category, price, imageUrl, isAvailable) VALUES (?, ?, ?, ?, ?)'
    );
    insertMenu.run('Spicy Mozzarella Pizza', 'Pizza', 14.5, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&q=80', 1);
    insertMenu.run('Classic Beef Burger', 'Burger', 11.0, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80', 1);
    insertMenu.run('Truffle Pasta Alfredo', 'Pasta', 16.0, 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&q=80', 1);
    insertMenu.run('Caesar Salad', 'Salad', 9.5, 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300&q=80', 1);
    insertMenu.run('Iced Caramel Latte', 'Drinks', 4.75, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&q=80', 1);
    insertMenu.run('Grilled Salmon Bowl', 'Main', 18.5, 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=300&q=80', 1);
    insertMenu.run('Pepperoni Supreme', 'Pizza', 15.9, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&q=80', 1);
    insertMenu.run('Crispy Chicken Burger', 'Burger', 10.5, 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=300&q=80', 1);
    insertMenu.run('Spaghetti Bolognese', 'Pasta', 13.75, 'https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=300&q=80', 1);
    insertMenu.run('Greek Feta Salad', 'Salad', 8.9, 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&q=80', 1);
    insertMenu.run('Berry Smoothie', 'Drinks', 5.5, 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=300&q=80', 1);
    insertMenu.run('Ribeye Steak & Fries', 'Main', 24.0, 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=300&q=80', 1);
  }

  const orderCount = db.prepare('SELECT COUNT(*) as count FROM orders').get() as { count: number };
  if (orderCount.count < 10) {
    db.prepare('DELETE FROM orders').run();
    const insertOrder = db.prepare(
      'INSERT INTO orders (customerName, totalAmount, status, itemsJson) VALUES (?, ?, ?, ?)'
    );
    const seedOrders: Array<[string, number, string, Array<{ name: string; qty: number; price: number }>]> = [
      ['Ali Valiyev', 25.5, 'new', [{ name: 'Spicy Mozzarella Pizza', qty: 1, price: 14.5 }, { name: 'Classic Beef Burger', qty: 1, price: 11.0 }]],
      ['Malika Karimova', 20.75, 'preparing', [{ name: 'Truffle Pasta Alfredo', qty: 1, price: 16.0 }, { name: 'Iced Caramel Latte', qty: 1, price: 4.75 }]],
      ['Jasur Toshmatov', 28.0, 'delivered', [{ name: 'Grilled Salmon Bowl', qty: 1, price: 18.5 }, { name: 'Caesar Salad', qty: 1, price: 9.5 }]],
      ['Dilnoza Saidova', 11.0, 'cancelled', [{ name: 'Classic Beef Burger', qty: 1, price: 11.0 }]],
      ['Sardorbek Alimov', 29.5, 'delivered', [{ name: 'Ribeye Steak & Fries', qty: 1, price: 24.0 }, { name: 'Berry Smoothie', qty: 1, price: 5.5 }]],
      ['Nigora Rustamova', 25.4, 'preparing', [{ name: 'Pepperoni Supreme', qty: 1, price: 15.9 }, { name: 'Caesar Salad', qty: 1, price: 9.5 }]],
      ['Bekzod Tursunov', 21.0, 'new', [{ name: 'Crispy Chicken Burger', qty: 2, price: 10.5 }]],
      ['Kamola Azizova', 18.65, 'delivered', [{ name: 'Spaghetti Bolognese', qty: 1, price: 13.75 }, { name: 'Iced Caramel Latte', qty: 1, price: 4.9 }]],
      ['Otabek Mirzayev', 24.0, 'delivered', [{ name: 'Ribeye Steak & Fries', qty: 1, price: 24.0 }]],
      ['Zarina Umarova', 14.4, 'preparing', [{ name: 'Greek Feta Salad', qty: 1, price: 8.9 }, { name: 'Berry Smoothie', qty: 1, price: 5.5 }]],
      ['Timur Rakhimov', 31.8, 'new', [{ name: 'Pepperoni Supreme', qty: 2, price: 15.9 }]],
      ['Madina Yusupova', 34.5, 'delivered', [{ name: 'Truffle Pasta Alfredo', qty: 1, price: 16.0 }, { name: 'Grilled Salmon Bowl', qty: 1, price: 18.5 }]]
    ];
    for (const [customer, total, status, items] of seedOrders) {
      insertOrder.run(customer, total, status, JSON.stringify(items));
    }
  }
}
