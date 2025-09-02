import type { NextApiRequest, NextApiResponse } from 'next';
import formidable from 'formidable';
import path from 'path';
import fs from 'fs/promises';
import { query } from '@/lib/db';

export const config = { api: { bodyParser: false } };

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const id = Number(req.query.id);
  if (!id || Number.isNaN(id)) return res.status(400).json({ success: false, error: 'Invalid id' });
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const imagesDir = path.join(process.cwd(), 'public', 'schoolImages');
    await fs.mkdir(imagesDir, { recursive: true });
    const form = formidable({
      multiples: false,
      uploadDir: imagesDir,
      keepExtensions: true,
      filename: (name, ext) => `${Date.now()}_${name.replace(/[^a-zA-Z0-9_.-]/g, '_')}${ext}`,
    });

    const { files } = await new Promise<{ files: formidable.Files }>((resolve, reject) => {
      form.parse(req, (err, _fields, files) => {
        if (err) return reject(err);
        resolve({ files });
      });
    });

    const imageFile = (files.image as formidable.File | formidable.File[]) || null;
    const fileObj = Array.isArray(imageFile) ? imageFile[0] : imageFile;
    if (!fileObj) return res.status(400).json({ success: false, error: 'Image is required' });

    const newFilename = (fileObj as formidable.File & { newFilename: string }).newFilename;
    await query('UPDATE schools SET image = ? WHERE id = ?', [newFilename, id]);
    return res.status(200).json({ success: true, image: newFilename });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Upload error';
    return res.status(500).json({ success: false, error: message });
  }
}



