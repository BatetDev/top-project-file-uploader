import { Router } from 'express';
import upload from '../config/multer.js';
import { ensureAuthenticated } from '../middleware/auth.js';
import {
  postUploadFile,
  getFileDetails,
  downloadFile,
} from '../controllers/fileController.js';

const fileRouter = Router();

// Upload to root
fileRouter.post(
  '/upload',
  ensureAuthenticated,
  upload.single('file'),
  postUploadFile,
);

// File details & download
fileRouter.get('/:id', ensureAuthenticated, getFileDetails);
fileRouter.get('/:id/download', ensureAuthenticated, downloadFile);

export default fileRouter;
