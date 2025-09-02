import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const { image } = req.body || {};
    if (!image || typeof image !== 'string') {
      return res.status(400).json({ success: false, error: 'image is required' });
    }
    await query('UPDATE schools SET image = ?', [image]);
    return res.status(200).json({ success: true });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Bulk update error';
    return res.status(500).json({ success: false, error: message });
  }
}



