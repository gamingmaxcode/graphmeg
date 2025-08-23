# Panduan Deployment Graphmeg ke cPanel Hosting

## Persiapan File

### 1. Build Aplikasi untuk Production

Di Replit, jalankan command berikut:

```bash
npm run build
```

Ini akan membuat folder `dist` yang berisi file production-ready.

### 2. File yang Harus Diupload

Upload semua file berikut ke hosting cPanel Anda:

```
├── dist/                    # Hasil build (folder utama)
├── server/                  # Backend files
├── shared/                  # Shared schema
├── package.json             # Dependencies
├── package-lock.json        # Lock file
├── database.sql             # Database schema
├── .env                     # Environment variables (buat baru)
├── drizzle.config.ts        # Database config
├── tsconfig.json            # TypeScript config
└── node_modules/            # Dependencies (install di server)
```

## Langkah-langkah Deployment

### Step 1: Setup Database PostgreSQL

1. **Login ke cPanel**
2. **Buka "PostgreSQL Databases"**
3. **Buat Database Baru**:
   - Nama database: `graphmeg_db` (atau sesuai keinginan)
   - Catat username dan password database

4. **Import Database Schema**:
   - Buka phpPgAdmin atau database manager
   - Import file `database.sql`
   - Atau copy-paste isi file `database.sql` ke SQL query

### Step 2: Setup Environment Variables

1. **Buat file `.env` di root directory**:

```env
# Database Configuration
DATABASE_URL=postgresql://db_username:db_password@localhost:5432/graphmeg_db

# Session Secret (generate random string)
SESSION_SECRET=generate-very-long-random-string-here

# Environment
NODE_ENV=production
PORT=5000

# Optional: Object Storage (jika menggunakan cloud storage)
PRIVATE_OBJECT_DIR=/your-bucket/.private
PUBLIC_OBJECT_SEARCH_PATHS=/your-bucket/public
```

**Ganti nilai berikut**:
- `db_username`: Username database PostgreSQL Anda
- `db_password`: Password database PostgreSQL Anda  
- `graphmeg_db`: Nama database yang Anda buat
- `SESSION_SECRET`: String random panjang untuk security

### Step 3: Upload Files ke Hosting

1. **Compress semua file** menjadi ZIP
2. **Upload via File Manager cPanel**:
   - Login ke cPanel
   - Buka File Manager
   - Navigate ke folder `public_html` (atau domain folder)
   - Upload file ZIP
   - Extract semua file

3. **Set Permissions**:
   - File .env: 644
   - Folder uploads: 755
   - File JavaScript: 644

### Step 4: Install Dependencies

1. **Akses Terminal/SSH** (jika tersedia)
2. **Navigate ke folder aplikasi**:
```bash
cd public_html
```

3. **Install Node.js dependencies**:
```bash
npm install --production
```

**Jika tidak ada akses SSH/Terminal**:
- Upload folder `node_modules` yang sudah di-install di local
- Atau minta provider hosting untuk install dependencies

### Step 5: Setup Node.js App

1. **Buka "Node.js Apps" di cPanel**
2. **Create New App**:
   - Node.js Version: 18.x atau 20.x
   - Application Root: `/public_html` (atau folder aplikasi)
   - Application URL: domain Anda
   - Startup File: `server/index.js`

3. **Set Environment Variables** di Node.js App settings:
   - `NODE_ENV`: `production`
   - `DATABASE_URL`: connection string database Anda
   - `SESSION_SECRET`: random secret string

### Step 6: Build dan Start Aplikasi

1. **Build TypeScript** (jika diperlukan):
```bash
npx tsc
```

2. **Start aplikasi**:
```bash
npm run start
```

Atau set di cPanel Node.js Apps untuk auto-start.

### Step 7: Setup Domain dan SSL

1. **Point Domain** ke hosting Anda
2. **Enable SSL Certificate** di cPanel
3. **Test aplikasi** di browser

## Konfigurasi Tambahan

### A. Setup Reverse Proxy (jika diperlukan)

Buat file `.htaccess` di `public_html`:

```apache
RewriteEngine On
RewriteRule ^(?!\.well-known/)(.*)$ http://localhost:5000/$1 [P,L]
```

### B. Setup Static Files Serving

Untuk serve file static (images, CSS, JS), pastikan:

1. File build di folder `dist` dapat diakses
2. Set proper MIME types di `.htaccess`

### C. Database Backup

Setup automatic backup untuk database PostgreSQL Anda.

## Testing Deployment

1. **Akses aplikasi** via browser
2. **Test semua fitur**:
   - Homepage loading
   - Product grid
   - Admin panel
   - Upload files
   - Database operations

3. **Check logs** untuk error

## Troubleshooting

### Database Connection Error
- Periksa DATABASE_URL di .env
- Pastikan database PostgreSQL running
- Check username/password database

### Node.js App Not Starting
- Check Node.js version compatibility
- Verify package.json startup script
- Check error logs di cPanel

### File Upload Error
- Set folder permissions untuk uploads
- Check disk space hosting
- Verify object storage config

### SSL/HTTPS Issues
- Enable SSL certificate di cPanel
- Update URLs dari HTTP ke HTTPS
- Check mixed content warnings

## Contact Support

Jika mengalami kendala, hubungi:
- Provider hosting untuk support server
- Developer untuk issue aplikasi

## Security Checklist

- [ ] .env file tidak dapat diakses public
- [ ] Database credentials aman
- [ ] SSL certificate aktif
- [ ] File permissions proper
- [ ] Regular database backup
- [ ] Update dependencies secara berkala