import prisma from '../db/prisma.js';
import { uploadToSupabase } from '../config/supabase.js';

// Upload a file to root (saved directly to Supabase)
export const postUploadFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.redirect('/');
    }

    // 1. Upload buffer to Supabase Storage
    const { publicUrl } = await uploadToSupabase(req.file);

    // 2. Save file metadata & Supabase URL to PostgreSQL
    await prisma.file.create({
      data: {
        name: req.file.originalname,
        size: req.file.size,
        path: publicUrl, // Storing cloud URL instead of local path
        mimeType: req.file.mimetype || 'application/octet-stream',
        userId: req.user.id,
      },
    });

    res.redirect('/');
  } catch (err) {
    next(err);
  }
};

// View details of a specific file
export const getFileDetails = async (req, res, next) => {
  const fileId = Number(req.params.id);

  try {
    const file = await prisma.file.findUnique({
      where: { id: fileId },
      include: { folder: true },
    });

    if (!file || file.userId !== req.user.id) {
      return res.status(404).send('File not found.');
    }

    res.render('file-details', { file });
  } catch (err) {
    next(err);
  }
};

// Download file from cloud
export const downloadFile = async (req, res, next) => {
  const fileId = Number(req.params.id);

  try {
    const file = await prisma.file.findUnique({
      where: { id: fileId },
    });

    if (!file || file.userId !== req.user.id) {
      return res.status(404).send('File not found.');
    }

    // Supabase supports `?download=` to trigger a browser download prompt
    res.redirect(`${file.path}?download=${encodeURIComponent(file.name)}`);
  } catch (err) {
    next(err);
  }
};
