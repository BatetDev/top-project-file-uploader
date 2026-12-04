import { Router } from 'express';
import upload from '../config/multer.js';
import { ensureAuthenticated } from '../middleware/auth.js';
import { postUploadFile } from '../controllers/fileController.js';

const fileRouter = Router();

// 1. Check auth -> 2. Multer parses single file -> 3. Controller saves to db
fileRouter.post(
  '/upload',
  ensureAuthenticated,
  upload.single('file'),
  postUploadFile,
);

export default fileRouter;
