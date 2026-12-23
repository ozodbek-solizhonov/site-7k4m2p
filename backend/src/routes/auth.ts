import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../db';
import { signToken, requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };
  if (!email || !password) {
    res.status(422).json({ error: 'Email and password are required' });
    return;
  }

  const user = db
    .prepare('SELECT id, name, email, passwordHash, role FROM users WHERE email = ?')
    .get(email) as
    | { id: number; name: string; email: string; passwordHash: string; role: 'admin' | 'manager' }
    | undefined;

  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  const payload = { id: user.id, name: user.name, email: user.email, role: user.role };
  const token = signToken(payload);
  res.json({ token, user: payload });
});

router.get('/me', requireAuth, (req: AuthRequest, res) => {
  res.json({ user: req.user });
});

export default router;
