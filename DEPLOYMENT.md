# Deployment Guide — Logical Triangle Ltd Frontend

This guide covers deployment to **Digital Ocean** (App Platform or Droplet) and **aaPanel** (VPS with Nginx).

---

## Prerequisites

- Node.js 18.17.0 or higher (LTS recommended: 20.x)
- npm 9.0.0 or higher
- Git

---

## Build for Production

```bash
# Install dependencies
npm ci

# Run production build
npm run build
```

This creates a `.next` folder with the standalone output.

---

## Option 1: Digital Ocean App Platform

### Step 1: Connect Repository
1. Go to Digital Ocean → Apps → Create App
2. Connect your GitHub/GitLab repository
3. Select the branch to deploy

### Step 2: Configure Build Settings
- **Build Command:** `npm ci && npm run build`
- **Run Command:** `npm run start`
- **HTTP Port:** `3000`

### Step 3: Environment Variables
Add these in the App Platform settings:
```
NODE_ENV=production
PORT=3000
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Step 4: Deploy
Click "Deploy" and wait for the build to complete.

---

## Option 2: Digital Ocean Droplet / VPS with aaPanel

### Step 1: Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version  # Should be 20.x
npm --version   # Should be 9.x or higher

# Install PM2 for process management
sudo npm install -g pm2
```

### Step 2: Clone and Build

```bash
# Create app directory
sudo mkdir -p /var/www/logicaltriangle
sudo chown -R $USER:$USER /var/www/logicaltriangle

# Clone repository
cd /var/www/logicaltriangle
git clone https://github.com/your-org/frontend.git .

# Install dependencies
npm ci

# Create production environment file
cp .env.example .env.production.local
nano .env.production.local  # Edit with your values

# Build for production
npm run build
```

### Step 3: Run with PM2

```bash
# Start the application
pm2 start npm --name "logicaltriangle" -- start

# Save PM2 process list
pm2 save

# Setup PM2 to start on boot
pm2 startup
# Run the command it outputs
```

### Step 4: Configure Nginx & Edge Hardening

For production deployment, copy the hardened Nginx configuration from [`deploy/nginx/logicaltriangle.conf`](file:///c:/Users/CUBE/Desktop/ltc-main/deploy/nginx/logicaltriangle.conf):

1. **Add Rate Limit Zones in `/etc/nginx/conf.d/rate_limits.conf`**:
   ```nginx
   limit_req_zone $binary_remote_addr zone=contact_limit:10m rate=2r/m;
   limit_req_zone $binary_remote_addr zone=general_limit:10m rate=30r/s;
   limit_conn_zone $binary_remote_addr zone=perip:10m;
   limit_req_status 429;
   limit_conn_status 429;
   ```

2. **Copy Site Config to `/etc/nginx/sites-available/logicaltriangle`**:
   ```bash
   sudo cp deploy/nginx/logicaltriangle.conf /etc/nginx/sites-available/logicaltriangle
   sudo ln -sf /etc/nginx/sites-available/logicaltriangle /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```

### Step 5: Configure Fail2ban (Optional / Recommended)

To automatically jail abusive IPs hitting `/api/contact` rate limits or probing scanner paths:

```bash
# Install Fail2ban
sudo apt install -y fail2ban

# Copy filter and jail configs from project repo
sudo cp deploy/fail2ban/filter.d/* /etc/fail2ban/filter.d/
sudo cp deploy/fail2ban/jail.d/* /etc/fail2ban/jail.d/

# Restart Fail2ban
sudo systemctl restart fail2ban
sudo fail2ban-client status
```

### Step 6: UFW Host Firewall Setup

Ensure only public HTTP/HTTPS ports (80/443) and SSH (22) are exposed. Next.js port 3000 must NOT be exposed to the public internet:

```bash
# Allow SSH, HTTP, HTTPS
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status
```

---

## Standalone Output Deployment

For minimal deployment without node_modules:

```bash
# After building, copy these to your server:
.next/standalone/          # Contains server.js and minimal dependencies
.next/static/              # Static assets
public/                    # Public files

# On server, run:
cd /var/www/logicaltriangle/.next/standalone
node server.js
```

---

## Updating the Application

```bash
cd /var/www/logicaltriangle

# Pull latest changes
git pull origin main

# Install any new dependencies
npm ci

# Rebuild
npm run build

# Restart PM2
pm2 restart logicaltriangle
```

---

## Monitoring

```bash
# View logs
pm2 logs logicaltriangle

# Monitor resources
pm2 monit

# Check status
pm2 status
```

---

## Troubleshooting

### Build fails with memory error
```bash
# Increase Node.js memory limit
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

### Port already in use
```bash
# Find and kill process on port 3000
sudo lsof -i :3000
sudo kill -9 <PID>
```

### Permission denied
```bash
# Fix ownership
sudo chown -R $USER:$USER /var/www/logicaltriangle
```

### PM2 not starting on reboot
```bash
pm2 startup
pm2 save
```

---

## Health Check

The application should respond at:
- `http://localhost:3000` (local)
- `https://your-domain.com` (production)

Check the response headers for:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Cache-Control` headers on static assets
