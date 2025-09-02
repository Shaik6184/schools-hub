import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const id = Number(req.query.id);
  if (!id || Number.isNaN(id)) return res.status(400).json({ success: false, error: 'Invalid id' });

  if (req.method === 'GET') {
    type SchoolRow = {
      id: number;
      name: string;
      address: string;
      city: string;
      state: string;
      contact: string;
      image: string;
      email_id: string;
    };
    const rows = await query<SchoolRow>('SELECT id, name, address, city, state, contact, image, email_id FROM schools WHERE id = ? LIMIT 1', [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: 'Not found' });
    return res.status(200).json({ success: true, data: rows[0] });
  }

  if (req.method === 'PUT') {
    const { name, address, city, state, contact, email_id } = req.body || {};
    await query('UPDATE schools SET name = ?, address = ?, city = ?, state = ?, contact = ?, email_id = ? WHERE id = ?', [name, address, city, state, contact, email_id, id]);
    return res.status(200).json({ success: true });
  }

  if (req.method === 'DELETE') {
    await query('DELETE FROM schools WHERE id = ?', [id]);
    return res.status(200).json({ success: true });
  }

  res.setHeader('Allow', 'GET, PUT, DELETE');
  return res.status(405).json({ success: false, error: 'Method Not Allowed' });
}




