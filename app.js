import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import session from 'express-session';
import { PrismaSessionStore } from '@quixo3/prisma-session-store';
import prisma from './db/prisma.js';
import passport from './config/passport.js';
import multer from 'multer';
import authRouter from './routes/authRouter.js';
import fileRouter from './routes/fileRouter.js';
import folderRouter from './routes/folderRouter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Set view engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Body parser & static assets
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Session middleware using Prisma store
app.use(
  session({
    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
    },
    secret: process.env.SESSION_SECRET || 'cats',
    resave: false,
    saveUninitialized: false,
    store: new PrismaSessionStore(prisma, {
      checkPeriod: 2 * 60 * 1000, // Prune expired sessions every 2 minutes
      dbRecordIdIsSessionId: true,
      dbRecordIdFunction: undefined,
    }),
  }),
);

// Initialize Passport and session tracking
app.use(passport.session());

// Custom middleware to make `currentUser` available in all EJS templates
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});

app.use('/', authRouter);
app.use('/files', fileRouter);
app.use('/folders', folderRouter);

app.get('/', async (req, res, next) => {
  try {
    let files = [];
    let folders = [];

    if (req.user) {
      folders = await prisma.folder.findMany({
        where: { userId: req.user.id },
        orderBy: { createdAt: 'desc' },
      });

      files = await prisma.file.findMany({
        where: { userId: req.user.id, folderId: null },
        orderBy: { createdAt: 'desc' },
      });
    }
    res.render('index', { files, folders });
  } catch (err) {
    next(err);
  }
});

// Global error handler
app.use((err, req, res, next) => {
  let message = err.message || 'An unexpected error occurred.';

  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      message = 'File is too large. Maximum allowed size is 5 MB.';
    }
  }

  res.status(400).render('error', { message });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
