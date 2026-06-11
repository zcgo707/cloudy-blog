#!/bin/bash
# Cloudy Blog 部署脚本
# 用法: ./deploy.sh your-domain.com

set -e

DOMAIN=${1:-your-domain.com}
echo "Deploying Cloudy Blog to $DOMAIN..."

# 1. Install Node.js if needed
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

# 2. Install PM2
npm install -g pm2

# 3. Install Nginx if needed
if ! command -v nginx &> /dev/null; then
    sudo apt-get update
    sudo apt-get install -y nginx
fi

# 4. Install certbot for SSL
if ! command -v certbot &> /dev/null; then
    sudo apt-get install -y certbot python3-certbot-nginx
fi

# 5. Build project
echo "Building..."
npm ci --registry=https://registry.npmmirror.com
npm run build

# 6. Get SSL certificate
echo "Getting SSL certificate..."
sudo certbot --nginx -d $DOMAIN --non-interactive --agree-tos -m admin@$DOMAIN || true

# 7. Configure Nginx
sudo tee /etc/nginx/sites-available/cloudy-blog > /dev/null << NGINX
server {
    listen 80;
    server_name $DOMAIN;
    return 301 https://\$server_name\$request_uri;
}
server {
    listen 443 ssl http2;
    server_name $DOMAIN;
    ssl_certificate /etc/letsencrypt/live/$DOMAIN/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/$DOMAIN/privkey.pem;
    client_max_body_size 50M;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }
}
NGINX

# 8. Enable site
sudo ln -sf /etc/nginx/sites-available/cloudy-blog /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx

# 9. Start with PM2
echo "Starting application..."
pm2 start ecosystem.config.js --env production
pm2 save
pm2 startup

echo "Done! Visit https://$DOMAIN"
echo "Admin: /login (admin / admin123)"
