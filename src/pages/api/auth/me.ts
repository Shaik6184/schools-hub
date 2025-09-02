import type { NextApiRequest, NextApiResponse } from 'next';
import { readTokenFromCookie, verifyToken } from '@/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const token = readTokenFromCookie(req);
  if (!token) return res.status(200).json({ authenticated: false });
  const payload = verifyToken(token);
  if (!payload) return res.status(200).json({ authenticated: false });
  return res.status(200).json({ authenticated: true, user: payload });
}


