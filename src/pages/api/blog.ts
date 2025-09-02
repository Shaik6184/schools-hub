import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

type Post = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  image: string | null;
  author: string;
  reading_time_minutes: number;
  created_at: string;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  const page = Number(req.query.page ?? 1) || 1;
  const pageSize = Math.min(12, Number(req.query.pageSize ?? 10) || 10);
  const offset = (page - 1) * pageSize;

  const filters: string[] = [];
  const params: unknown[] = [];
  if (q) { filters.push('title LIKE ?'); params.push(`%${q}%`); }
  if (category) { filters.push('category = ?'); params.push(category); }
  const where = filters.length ? `WHERE ${filters.join(' AND ')}` : '';

  const totalRows = await query<{ count: number }>(`SELECT COUNT(*) as count FROM posts ${where}`, params);
  const total = totalRows[0]?.count ?? 0;

  const posts = await query<Post>(
    `SELECT id, title, slug, excerpt, content, category, image, author, reading_time_minutes, created_at
     FROM posts ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    [...params, pageSize, offset]
  );

  const categories = await query<{ category: string }>(
    'SELECT DISTINCT category FROM posts ORDER BY category ASC'
  );

  return res.status(200).json({ success: true, data: posts, meta: { total, page, pageSize, categories: categories.map(c => c.category) } });
}
