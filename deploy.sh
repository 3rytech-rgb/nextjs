#!/bin/bash
# Deployment script for The Sun Next.js application

set -e

echo "🚀 Starting deployment of The Sun Next.js application..."

# Navigate to project directory
cd /root/thesun-nextjs

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --production=false

# Build the application
echo "🔨 Building application..."
npm run build

# Create log directory if it doesn't exist
sudo mkdir -p /var/log/thesun-nextjs

# Stop existing PM2 process if running
echo "🛑 Stopping existing application..."
pm2 stop thesun-nextjs || true
pm2 delete thesun-nextjs || true

# Start the application with PM2
echo "▶️  Starting application..."
pm2 start ecosystem.config.js --env production

# Save PM2 configuration
pm2 save

# Setup log rotation
echo "📝 Setting up log rotation..."
sudo tee /etc/logrotate.d/thesun-nextjs > /dev/null <<EOF
/var/log/thesun-nextjs-*.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 root root
    postrotate
        pm2 reloadLogs
    endscript
}
EOF

# Wait for application to start
echo "⏳ Waiting for application to start..."
sleep 10

# Health check
echo "🔍 Performing health check..."
if curl -f http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ Application deployed successfully!"
    echo "🌐 Application is running at: http://190.254.2.225:3000"
    echo "📊 PM2 status:"
    pm2 status
else
    echo "❌ Health check failed!"
    pm2 logs thesun-nextjs --lines 20
    exit 1
fi

echo "🎉 Deployment completed successfully!"