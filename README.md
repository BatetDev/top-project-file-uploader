# File Uploader

<div align="center">

A stripped-down Google Drive clone built for The Odin Project's NodeJS curriculum: upload, organise, inspect, and download files backed by cloud storage and session-based authentication.

**Built with:**

![NodeJS](https://img.shields.io/badge/node.js-%2343853D.svg?style=for-the-badge&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/express-%23000000.svg?style=for-the-badge&logo=express&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/postgresql-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white) ![Neon](https://img.shields.io/badge/Neon-00E599?style=for-the-badge&logo=neon&logoColor=black) ![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white) ![EJS](https://img.shields.io/badge/EJS-%23B4CA65.svg?style=for-the-badge&logo=ejs&logoColor=black) ![Passport](https://img.shields.io/badge/Passport-34E27A?style=for-the-badge&logo=passport&logoColor=white) ![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwindcss&logoColor=white)

[View Code](https://github.com/BatetDev/top-project-file-uploader) - [Live Demo](https://top-project-file-uploader.onrender.com/)

</div>

## 📖 About

File Uploader is a full-stack personal cloud storage service where authenticated users can create nested folders, upload files directly to cloud object storage, view detailed file metadata, and download files on demand.

The live application is hosted on [Render](https://render.com/), with relational database persistence on [Neon](https://neon.tech/) and persistent binary object storage on [Supabase Storage](https://supabase.com/). Local development runs against a local PostgreSQL instance.

The application emphasises full-stack architecture, relational modelling, and security fundamentals:

- **ESM-First Prisma 7 ORM:** Model definitions, migrations, and database access powered by Prisma 7 using the `@prisma/adapter-pg` driver adapter.
- **Session Authentication:** Passport local strategy with `bcryptjs` password hashing, storing persistent sessions in PostgreSQL via `@quixo3/prisma-session-store` so logins survive server redeploys.
- **Cloud Storage via In-Memory Streaming:** Multer configured with `memoryStorage()` buffers incoming file streams in RAM and transmits them straight to Supabase Storage, bypassing the ephemeral server filesystem.
- **Relational Integrity & Cascade Deletion:** Folders and files are strictly linked to users. Deleting a folder triggers an `onDelete: Cascade` constraint in PostgreSQL, instantly wiping all nested file records.
- **Authorization & IDOR Protection:** Route-level ownership checks (`folder.userId === req.user.id` and `file.userId === req.user.id`) prevent Insecure Direct Object Reference vulnerabilities across all CRUD endpoints.
- **Server-Side File Validation:** Multer enforces a 5 MB file size ceiling alongside a MIME-type whitelist (images, PDFs, plain text, and zip archives) with custom error handling.

Built as part of The Odin Project's NodeJS curriculum.

## 🌫️ Key Features

✅ User registration and session-based authentication via Passport.js  
✅ Passwords hashed with bcrypt (10 salt rounds), never stored in plain text  
✅ Database-backed sessions stored in PostgreSQL via Prisma session store  
✅ Folder CRUD: create, rename, view, and delete folders  
✅ Upload files to the root drive or directly into specific folders  
✅ Cloud file persistence using Supabase Storage buckets  
✅ File inspection page displaying name, size, MIME type, and upload timestamp  
✅ Direct cloud file download preserving the original human-readable filename  
✅ Cascade deletion: deleting a folder cleans up all associated file metadata  
✅ Server-side file validation restricting size (≤ 5 MB) and MIME types  
✅ Strict authorization checks preventing users from accessing or modifying other users' folders or files

## 🛠 Built With

- [Node.js](https://nodejs.org/) (ES Modules) as the runtime
- [Express](https://expressjs.com/) for routing and middleware
- [PostgreSQL](https://www.postgresql.org/) for relational database persistence
- [Prisma ORM (v7)](https://www.prisma.io/) with `@prisma/adapter-pg` and `pg`
- [Supabase Storage](https://supabase.com/storage) for cloud object storage
- [Multer](https://github.com/expressjs/multer) for handling `multipart/form-data` uploads
- [Passport.js](https://www.passportjs.org/) with `passport-local` for authentication
- [express-session](https://github.com/expressjs/session) and [@quixo3/prisma-session-store](https://github.com/quixo3/prisma-session-store) for session persistence
- [bcryptjs](https://github.com/dcodeIO/bcrypt.js) for password hashing
- [EJS](https://ejs.co/) for server-rendered dynamic templates
- [Tailwind CSS](https://tailwindcss.com/) for UI styling
- [Neon](https://neon.tech/) for hosted, serverless PostgreSQL in production
- [Render](https://render.com/) for web service hosting

## 🧪 Getting Started

Requires Node.js 24.x and either a local PostgreSQL instance or a free [Neon](https://neon.tech/) project, plus a free [Supabase](https://supabase.com/) project for storage.

```bash
# Clone the repository
git clone https://github.com/BatetDev/top-project-file-uploader.git

# Navigate to project directory
cd top-project-file-uploader

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# then edit .env (see below)

# Apply Prisma migrations to create tables
npx prisma migrate dev

# Generate the Prisma client
npx prisma generate

# Run development server
npm run dev
```

### Environment variables

| Variable         | Purpose                                                      |
| ---------------- | ------------------------------------------------------------ |
| `DATABASE_URL`   | PostgreSQL connection string                                 |
| `SESSION_SECRET` | Secret key used to sign the session ID cookie                |
| `SUPABASE_URL`   | Supabase project API URL (e.g. `https://xyz.supabase.co`)    |
| `SUPABASE_KEY`   | Supabase secret service role key for uploading storage files |
| `PORT`           | Optional, defaults to `3000`                                 |

Generate a secure session secret with:

```bash
node -e "console.log(crypto.randomBytes(32).toString('hex'))"
```

### Database & Storage setup

1. **PostgreSQL / Neon:**
   - Create your local database or Neon cloud database.
   - Set `DATABASE_URL` in `.env`.
   - Run `npx prisma migrate dev` (or `npx prisma migrate deploy` in production).

2. **Supabase Storage:**
   - Create a project on [Supabase](https://supabase.com/).
   - Go to **Storage** and create a new public bucket named **`files`**.
   - Copy your Project URL and Secret Key from **Project Settings → API** into `.env`.

### Scripts

| Command         | Description                               |
| --------------- | ----------------------------------------- |
| `npm run dev`   | Starts development server with Nodemon    |
| `npm run build` | Compiles the Prisma Client for deployment |
| `npm start`     | Starts the production server with Node    |

The app runs locally at `http://localhost:3000`.

## 📜 Credits

- Original project by: [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-file-uploader)
