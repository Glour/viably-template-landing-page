#!/bin/bash
set -e

echo "🚀 Deploying Landing Page..."

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Build
echo "🔨 Building..."
npm run build

# Install PM2 if not present
if ! command -v pm2 &> /dev/null; then
    echo "📦 Installing PM2..."
    npm install -g pm2
fi

# Start with PM2
echo "▶️ Starting with PM2..."
pm2 stop landing-page || true
pm2 start npm --name "landing-page" -- start
pm2 save

echo "✅ Landing Page deployed!"
echo "🌐 Open http://localhost:3000"
echo "📊 PM2 status: pm2 status"
echo "📜 PM2 logs: pm2 logs landing-page"
