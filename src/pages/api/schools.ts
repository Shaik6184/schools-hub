import type { NextApiRequest, NextApiResponse } from 'next';
import formidable from 'formidable';
import path from 'path';
import fs from 'fs/promises';
import { query } from '@/lib/db';

export const config = {
  api: {
    bodyParser: false,
  },
};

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

type FormidableFileWithNewName = formidable.File & { newFilename: string };

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
      const city = typeof req.query.city === 'string' ? req.query.city.trim() : '';
      const page = Number(req.query.page ?? 1) || 1;
      const pageSize = Math.min(24, Number(req.query.pageSize ?? 12) || 12);
      const offset = (page - 1) * pageSize;

      const filters: string[] = [];
      const params: unknown[] = [];
      if (q) {
        filters.push('name LIKE ?');
        params.push(`%${q}%`);
      }
      if (city) {
        filters.push('city = ?');
        params.push(city);
      }
      const where = filters.length ? `WHERE ${filters.join(' AND ')}` : '';

      // Seed demo data if empty (dev only, no filters)
      const allCountRows = await query<{ count: number }>('SELECT COUNT(*) as count FROM schools');
      const allCount = allCountRows[0]?.count ?? 0;
      if (allCount === 0 && process.env.NODE_ENV !== 'production') {
        const demo = [
          ['Sishya School, Adyar', 'Adyar, Chennai', 'Chennai', 'Tamil Nadu', '044-12345678', '1756714348606_ChatGPT_Image_Aug_3__2025__07_37_28_PM.png', 'info@sishya.edu'],
          ['Ryan International School, Chennai', 'OMR, Chennai', 'Chennai', 'Tamil Nadu', '044-98765432', '1756714351517_ChatGPT_Image_Aug_3__2025__07_37_28_PM.png', 'info@ryan.edu'],
          ['PSBB Millennium School, OMR', 'OMR, Chennai', 'Chennai', 'Tamil Nadu', '044-24681012', '1756714351517_ChatGPT_Image_Aug_3__2025__07_37_28_PM.png', 'info@psbbmillennium.edu']
        ];
        for (const d of demo) {
          await query(
            'INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
            d as unknown as unknown[]
          );
        }
      }

      const totalRows = await query<{ count: number }>(`SELECT COUNT(*) as count FROM schools ${where}`, params);
      const total = totalRows[0]?.count ?? 0;

      const data = await query<SchoolRow>(
        `SELECT id, name, address, city, state, contact, image, email_id FROM schools ${where} ORDER BY id DESC LIMIT ? OFFSET ?`,
        [...params, pageSize, offset]
      );

      const cities = await query<{ city: string }>(
        "SELECT DISTINCT city FROM schools WHERE city IS NOT NULL AND city <> '' ORDER BY city ASC"
      );

      return res.status(200).json({ success: true, data, meta: { total, page, pageSize, cities: cities.map(c => c.city) } });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Error fetching schools';
      return res.status(500).json({ success: false, error: message });
    }
  }

  if (req.method === 'POST') {
    try {
      const imagesDir = path.join(process.cwd(), 'public', 'schoolImages');
      await fs.mkdir(imagesDir, { recursive: true });

      const form = formidable({
        multiples: false,
        uploadDir: imagesDir,
        keepExtensions: true,
        filename: (name, ext) => `${Date.now()}_${name.replace(/[^a-zA-Z0-9_.-]/g, '_')}${ext}`,
      });

      const { fields, files } = await new Promise<{ fields: formidable.Fields; files: formidable.Files }>((resolve, reject) => {
        form.parse(req, (err, fields, files) => {
          if (err) return reject(err);
          resolve({ fields, files });
        });
      });

      const name = String(fields.name || '').trim();
      const address = String(fields.address || '').trim();
      const city = String(fields.city || '').trim();
      const state = String(fields.state || '').trim();
      const contact = String(fields.contact || '').trim();
      const email_id = String(fields.email_id || '').trim();
      const imageFile = (files.image as formidable.File | formidable.File[]) || null;

      const fileObj = Array.isArray(imageFile) ? imageFile[0] : imageFile;

      if (!name || !address || !city || !state || !contact || !email_id || !fileObj) {
        return res.status(400).json({ success: false, error: 'All fields are required.' });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email_id)) {
        return res.status(400).json({ success: false, error: 'Invalid email address.' });
      }

      const newFilename = (fileObj as FormidableFileWithNewName).newFilename;
      const image = newFilename;

      await query(
        'INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [name, address, city, state, contact, image, email_id]
      );

      return res.status(200).json({ success: true });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Error saving school';
      return res.status(500).json({ success: false, error: message });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ success: false, error: 'Method Not Allowed' });
}


