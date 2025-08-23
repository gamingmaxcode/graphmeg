#!/bin/bash

# Graphmeg Startup Script untuk cPanel Hosting
# Pastikan file ini executable: chmod +x start.sh

echo "Starting Graphmeg Application..."

# Set environment
export NODE_ENV=production

# Check if .env file exists
if [ ! -f .env ]; then
    echo "Error: .env file not found. Please create .env file with database configuration."
    echo "Copy from .env.example and fill in your database details."
    exit 1
fi

# Check if database.sql has been imported
echo "Make sure you have imported database.sql to your PostgreSQL database"

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install --production
fi

# Build the application if dist folder doesn't exist
if [ ! -d "dist" ]; then
    echo "Building application..."
    npm run build
fi

# Push database schema (optional, only if using Drizzle)
# echo "Pushing database schema..."
# npm run db:push

# Start the application
echo "Starting Node.js application..."
npm start

# Alternative: Use PM2 for process management (if available)
# pm2 start dist/index.js --name "graphmeg"