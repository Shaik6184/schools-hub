import type { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcryptjs';
import { query } from '@/lib/db';
import { createAuthCookie, signToken } from '@/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Missing fields' });
    }

    const existing = await query<{ id: number }>('SELECT id FROM users WHERE email = ? LIMIT 1', [email]);
    if (existing.length) {
      return res.status(409).json({ success: false, error: 'Email already registered' });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const insertResult = await query<{ insertId: number }>('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)', [name, email, password_hash]);
    const insertedId = (insertResult as unknown as { insertId: number }).insertId || 0;

    const token = signToken({ id: insertedId, email, name });
    res.setHeader('Set-Cookie', createAuthCookie(token));
    return res.status(200).json({ success: true });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Signup error';
    return res.status(500).json({ success: false, error: message });
  }
}


