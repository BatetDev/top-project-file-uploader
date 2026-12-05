import prisma from '../db/prisma.js';
import { uploadToSupabase } from '../config/supabase.js';

// Create a new folder for the logged-in user
export const postCreateFolder = async (req, res, next) => {
  const { name } = req.body;

  try {
    if (!name || name.trim() === '') {
      return res.redirect('/');
    }

    await prisma.folder.create({
      data: {
        name: name.trim(),
        userId: req.user.id,
      },
    });

    res.redirect('/');
  } catch (err) {
    next(err);
  }
};

// View a single folder and its files
export const getFolder = async (req, res, next) => {
  const folderId = Number(req.params.id);

  try {
    const folder = await prisma.folder.findUnique({
      where: { id: folderId },
      include: {
        files: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    // Security check: verify folder exists AND belongs to the logged-in user
    if (!folder || folder.userId !== req.user.id) {
      return res.status(404).send('Folder not found.');
    }

    res.render('folder', { folder });
  } catch (err) {
    next(err);
  }
};

// Upload a file directly into a specific folder
export const postUploadToFolder = async (req, res, next) => {
  const folderId = Number(req.params.id);

  try {
    if (!req.file) {
      return res.redirect(`/folders/${folderId}`);
    }

    // Security check: ensure folder belongs to the user
    const folder = await prisma.folder.findUnique({
      where: { id: folderId },
    });

    if (!folder || folder.userId !== req.user.id) {
      return res.status(404).send('Folder not found.');
    }

    // 1. Upload to Supabase
    const { publicUrl } = await uploadToSupabase(req.file);

    // 2. Save metadata + Supabase URL to database
    await prisma.file.create({
      data: {
        name: req.file.originalname,
        size: req.file.size,
        path: publicUrl,
        mimeType: req.file.mimetype || 'application/octet-stream',
        userId: req.user.id,
        folderId: folder.id,
      },
    });

    res.redirect(`/folders/${folderId}`);
  } catch (err) {
    next(err);
  }
};

// Rename an existing folder
export const postRenameFolder = async (req, res, next) => {
  const folderId = Number(req.params.id);
  const { name } = req.body;

  try {
    if (!name || name.trim() === '') {
      return res.redirect(`/folder/${folderId}`);
    }

    // Security check: ensure user owns this folder before modifying
    const folder = await prisma.folder.findUnique({
      where: { id: folderId },
    });

    if (!folder || folder.userId !== req.user.id) {
      return res.status(404).send('Folder not found.');
    }

    await prisma.folder.update({
      where: { id: folderId },
      data: { name: name.trim() },
    });

    res.redirect(`/folders/${folderId}`);
  } catch (err) {
    next(err);
  }
};

// Delete a folder and its contents
export const postDeleteFolder = async (req, res, next) => {
  const folderId = Number(req.params.id);

  try {
    // Security check: ensure user owns this folder before deleting
    const folder = await prisma.folder.findUnique({
      where: { id: folderId },
    });

    if (!folder || folder.userId !== req.user.id) {
      return res.status(404).send('Folder not found.');
    }

    // Cascade delete automatically deletes nested files in PostgreSQL
    await prisma.folder.delete({
      where: { id: folderId },
    });

    res.redirect('/');
  } catch (err) {
    next(err);
  }
};
