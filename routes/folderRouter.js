import { Router } from 'express';
import upload from '../config/multer.js';
import { ensureAuthenticated } from '../middleware/auth.js';
import {
  postCreateFolder,
  getFolder,
  postUploadFolder,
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
  postUploadFolder,
);
folderRouter.post('/:id/rename', ensureAuthenticated, postRenameFolder);
folderRouter.post('/:id/delete', ensureAuthenticated, postDeleteFolder);

export default folderRouter;
