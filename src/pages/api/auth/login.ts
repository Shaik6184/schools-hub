import type { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcryptjs';
import { query } from '@/lib/db';
import { createAuthCookie, signToken } from '@/lib/auth';

type User = { id: number; name: string; email: string; password_hash: string };

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Missing fields' });
    }
    const users = await query<User>('SELECT id, name, email, password_hash FROM users WHERE email = ? LIMIT 1', [email]);
    if (!users.length) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }
    const user = users[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    const token = signToken({ id: user.id, email: user.email, name: user.name });
    res.setHeader('Set-Cookie', createAuthCookie(token));
    return res.status(200).json({ success: true });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Login error';
    return res.status(500).json({ success: false, error: message });
  }
}


