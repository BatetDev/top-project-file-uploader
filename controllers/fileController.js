import prisma from '../db/prisma.js';

export const postUploadFile = async (req, res, next) => {
  try {
    // If user clicked upload without selecting a file
    if (!req.file) {
      return res.redirect('/');
    }

    // Save file metadata to PostgreSQL
    await prisma.file.create({
      data: {
        name: req.file.originalname,
        size: req.file.size,
        path: req.file.path,
        mimeType: req.file.mimeType || 'application/octet-stream',
        userId: req.user.id,
      },
    });

    res.redirect('/');
  } catch (err) {
    next(err);
  }
};
