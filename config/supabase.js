import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Helper function to upload file buffer to Supabase Storage
export const uploadToSupabase = async (file) => {
  const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
  const ext = path.extname(file.originalname);
  const baseName = path.basename(file.originalname, ext);
  const cloudFilename = `${baseName}-${uniqueSuffix}${ext}`;

  const { error } = await supabase.storage
    .from('files')
    .upload(cloudFilename, file.buffer, {
      contentType: file.mimetype || 'application/octet-stream',
      upsert: false,
    });

  if (error) {
    throw error;
  }

  // Get the public URL for the uploaded file
  const { data } = supabase.storage.from('files').getPublicUrl(cloudFilename);

  return {
    filename: cloudFilename,
    publicUrl: data.publicUrl,
  };
};

export default supabase;
