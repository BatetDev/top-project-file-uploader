import { Router } from 'express';
import upload from '../config/multer.js';
import { ensureAuthenticated } from '../middleware/auth.js';
import {
  postCreateFolder,
  getFolder,
  postUploadToFolder,
  postRenameFolder,
  postDeleteFolder,
} from '../controllers/folderController.js';

const folderRouter = Router();

// Protect folder creation behind authentication
folderRouter.post('/', ensureAuthenticated, postCreateFolder);
folderRouter.get('/:id', ensureAuthenticated, getFolder);
folderRouter.post(
  '/:id/upload',
  ensureAuthenticated,
  upload.single('file'),
  postUploadToFolder,
);
folderRouter.post('/:id/rename', ensureAuthenticated, postRenameFolder);
folderRouter.post('/:id/delete', ensureAuthenticated, postDeleteFolder);

export default folderRouter;
