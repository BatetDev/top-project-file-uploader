import multer from 'multer';

// Store file in memory (RAM) as a Buffer instead of writing to local disk
const storage = multer.memoryStorage();

// Allowed MIME types whitelist
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
  'text/plain',
  'application/zip',
];

const fileFilter = (req, file, cb) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true); // Accept file
  } else {
    cb(
      new Error(
        'Invalid file type. Only images, PDFs, text, and zip files are allowed.',
      ),
      false,
    );
  }
};

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB in bytes
  },
  fileFilter,
});

export default upload;
