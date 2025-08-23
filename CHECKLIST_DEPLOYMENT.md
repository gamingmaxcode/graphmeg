# Checklist Deployment Graphmeg ke cPanel

## Pre-Deployment Checklist

### ✅ File Preparation
- [ ] File `database.sql` sudah dibuat
- [ ] File `.env.example` tersedia sebagai template
- [ ] File `.htaccess` untuk konfigurasi server
- [ ] File `DEPLOYMENT_GUIDE.md` untuk panduan lengkap
- [ ] File `start.sh` untuk startup script (optional)
- [ ] File `app.js` untuk entry point alternatif (optional)

### ✅ Build Process
- [ ] Jalankan `npm run build` untuk build production
- [ ] Folder `dist` tergenerate dengan benar
- [ ] File client build (HTML, CSS, JS) tersedia di `dist`
- [ ] File server build (Node.js) tersedia di `dist/index.js`

### ✅ Database Preparation
- [ ] PostgreSQL database sudah dibuat di cPanel
- [ ] Username dan password database sudah dicatat
- [ ] File `database.sql` sudah di-import ke database
- [ ] Tabel `products`, `flash_sales`, `settings`, `sessions` sudah terbuat
- [ ] Data sample sudah terload (optional)

## Deployment Checklist

### ✅ Hosting Setup
- [ ] Login ke cPanel hosting
- [ ] PostgreSQL database sudah aktif dan configured
- [ ] Node.js Apps feature tersedia di cPanel
- [ ] File manager access tersedia

### ✅ File Upload
- [ ] Semua file aplikasi sudah diupload
- [ ] Folder structure benar:
  ```
  public_html/
  ├── dist/
  ├── server/
  ├── shared/
  ├── .env
  ├── .htaccess
  ├── database.sql
  ├── package.json
  └── node_modules/
  ```
- [ ] File permissions sudah benar (644 untuk files, 755 untuk folders)
- [ ] File `.env` sudah dikonfigurasi dengan database credentials

### ✅ Environment Configuration
- [ ] File `.env` berisi DATABASE_URL yang benar
- [ ] SESSION_SECRET sudah di-generate (random string)
- [ ] NODE_ENV=production sudah di-set
- [ ] PORT sudah dikonfigurasi (biasanya 5000)

### ✅ Node.js App Setup
- [ ] Node.js App sudah dibuat di cPanel
- [ ] Node.js version 18.x atau 20.x dipilih
- [ ] Application Root sudah di-set ke folder aplikasi
- [ ] Startup File sudah di-set (dist/index.js atau app.js)
- [ ] Environment variables sudah di-set di cPanel
- [ ] App sudah di-start dan running

### ✅ Dependencies
- [ ] `npm install --production` sudah dijalankan
- [ ] Semua packages terinstall dengan benar
- [ ] Tidak ada missing dependencies errors

## Post-Deployment Testing

### ✅ Basic Functionality
- [ ] Website loading tanpa error
- [ ] Homepage tampil dengan benar
- [ ] Navigation menu berfungsi
- [ ] Logo dan branding tampil

### ✅ Product Features
- [ ] Product grid loading dengan benar
- [ ] Category filtering berfungsi
- [ ] Product detail pages accessible
- [ ] Product images loading

### ✅ Admin Panel
- [ ] Admin panel accessible (/admin)
- [ ] Login/authentication working (jika ada)
- [ ] Product CRUD operations berfungsi
- [ ] File upload working
- [ ] Flash sales management working

### ✅ Database Operations
- [ ] Data bisa dibaca dari database
- [ ] Data bisa ditulis ke database
- [ ] Product creation working
- [ ] Product updates working
- [ ] Flash sales working

### ✅ Performance & Security
- [ ] SSL certificate active (HTTPS)
- [ ] Static files loading dengan caching
- [ ] Gzip compression active
- [ ] Security headers configured
- [ ] .env file tidak accessible via web
- [ ] database.sql file tidak accessible via web

### ✅ Contact & Integration
- [ ] WhatsApp links working
- [ ] Shopee links working
- [ ] Instagram links working
- [ ] Contact information correct

## Troubleshooting Common Issues

### Database Connection Issues
- [ ] Check DATABASE_URL format
- [ ] Verify database credentials
- [ ] Ensure PostgreSQL service is running
- [ ] Check firewall/network access

### Node.js App Issues
- [ ] Check Node.js version compatibility
- [ ] Verify startup file path
- [ ] Check application logs
- [ ] Ensure all dependencies installed

### File Upload Issues
- [ ] Check folder permissions
- [ ] Verify disk space
- [ ] Check upload limits
- [ ] Test with small files first

### Performance Issues
- [ ] Enable caching in .htaccess
- [ ] Optimize images
- [ ] Check database query performance
- [ ] Monitor resource usage

## Final Verification

### ✅ Production Ready
- [ ] Semua fitur utama berfungsi
- [ ] Tidak ada console errors
- [ ] Mobile responsive working
- [ ] Cross-browser compatibility tested
- [ ] Performance acceptable
- [ ] Security measures implemented

### ✅ Documentation
- [ ] Deployment guide tersedia
- [ ] Environment variables documented
- [ ] Database schema documented
- [ ] API endpoints documented (jika diperlukan)

### ✅ Backup & Maintenance
- [ ] Database backup system setup
- [ ] Regular backup schedule planned
- [ ] Update procedure documented
- [ ] Monitoring setup (optional)

## Support Information

**Developer Contact:**
- Email: [your-email]
- WhatsApp: [your-whatsapp]

**Hosting Support:**
- Provider: [hosting-provider]
- Support URL: [support-url]
- Account Details: [account-info]

**Application Details:**
- Name: Graphmeg
- Version: 1.0.0
- Framework: React + Express.js
- Database: PostgreSQL
- Deployment Date: [date]