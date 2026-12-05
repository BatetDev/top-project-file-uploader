import multer from 'multer';

// Store file in memory (RAM) as a Buffer instead of writing to local disk
const storage = multer.memoryStorage();

const upload = multer({ storage });

export default upload;
