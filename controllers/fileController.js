import path from 'node:path';
import prisma from '../db/prisma.js';

// Upload a file to root
export const postUploadFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.redirect('/');
    }

    await prisma.file.create({
      data: {
        name: req.file.originalname,
        size: req.file.size,
        path: req.file.path,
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

    // Security check: ensure file exists and belongs to the logged-in user
    if (!file || file.userId !== req.user.id) {
      return res.status(404).send('File not found.');
    }

    res.render('file-details', { file });
  } catch (err) {
    next(err);
  }
};

// Download a specific file
export const downloadFile = async (req, res, next) => {
  const fileId = Number(req.params.id);

  try {
    const file = await prisma.file.findUnique({
      where: { id: fileId },
    });

    // Security check: verify ownership
    if (!file || file.userId !== req.user.id) {
      return res.status(404).send('File not found.');
    }

    const absolutePath = path.resolve(file.path);

    res.download(absolutePath, file.name, (err) => {
      if (err) {
        next(err);
      }
    });
  } catch (err) {
    next(err);
  }
};
