#!/usr/bin/env node

/**
 * Graphmeg Application Entry Point for cPanel Node.js Apps
 * 
 * File ini adalah entry point alternatif untuk cPanel Node.js Apps
 * jika cPanel memerlukan file app.js sebagai startup file.
 * 
 * Jika startup file di cPanel sudah di-set ke dist/index.js,
 * maka file ini tidak diperlukan.
 */

const path = require('path');
const { pathToFileURL } = require('url');

// Set NODE_ENV jika belum di-set
if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = 'production';
}

// Import dan jalankan aplikasi utama
async function startApp() {
  try {
    // Path ke built application
    const appPath = path.join(__dirname, 'dist', 'index.js');
    
    // Import aplikasi menggunakan dynamic import
    const { default: app } = await import(pathToFileURL(appPath).href);
    
    console.log('Graphmeg application started successfully');
  } catch (error) {
    console.error('Error starting Graphmeg application:', error);
    process.exit(1);
  }
}

startApp();