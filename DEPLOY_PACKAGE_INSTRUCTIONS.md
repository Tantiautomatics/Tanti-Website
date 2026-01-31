# 🚀 GoDaddy Deployment Package - Ready to Upload

## 📦 What's Included

This package contains everything you need to deploy your website to GoDaddy:

### Required Files:
1. **`.next/standalone/`** - Complete standalone build (all dependencies included)
2. **`.next/static/`** - Static assets (CSS, JS, images)
3. **`public/`** - Public files (images, videos, etc.)
4. **`package.json`** - Dependencies list
5. **`next.config.js`** - Next.js configuration
6. **`node_modules/`** - Production dependencies (optional, can install on server)

---

## 🎯 Deployment Methods

### Method 1: Standalone Build (Easiest - Recommended)

The standalone build includes everything needed to run the site.

#### Step 1: Upload Files to GoDaddy

Upload these folders to your GoDaddy server:
- `.next/standalone/` → Upload entire folder
- `.next/static/` → Upload entire folder  
- `public/` → Upload entire folder

#### Step 2: SSH into Your Server

```bash
ssh username@your-server-ip
```

#### Step 3: Navigate to Uploaded Files

```bash
cd /path/to/uploaded/files
```

#### Step 4: Install Node.js (if not installed)

```bash
# Check if Node.js is installed
node --version

# If not installed, install Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Step 5: Start the Server

```bash
cd .next/standalone
node server.js
```

#### Step 6: Keep It Running with PM2

```bash
# Install PM2 globally
npm install -g pm2

# Start your app
cd /path/to/.next/standalone
pm2 start server.js --name "tanti-website"

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

#### Step 7: Configure Reverse Proxy (Nginx/Apache)

**For Nginx:**
```nginx
server {
    listen 80;
    server_name www.tanti.co tanti.co;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**For Apache:**
```apache
<VirtualHost *:80>
    ServerName www.tanti.co
    ServerAlias tanti.co

    ProxyPreserveHost On
    ProxyPass / http://localhost:3000/
    ProxyPassReverse / http://localhost:3000/
</VirtualHost>
```

---

### Method 2: Full Project Upload

If you prefer to upload the entire project:

#### Step 1: Upload All Files

Upload these to your GoDaddy server:
- All project files (except `node_modules` and `.next` - we'll build on server)

#### Step 2: SSH into Server

```bash
ssh username@your-server-ip
cd /path/to/uploaded/project
```

#### Step 3: Install Dependencies

```bash
yarn install --production
# or
npm install --production
```

#### Step 4: Build the Project

```bash
yarn build
# or
npm run build
```

#### Step 5: Start the Server

```bash
yarn start
# or
npm start
```

#### Step 6: Use PM2 to Keep Running

```bash
pm2 start npm --name "tanti-website" -- start
pm2 save
pm2 startup
```

---

## 📋 Quick Deployment Checklist

- [ ] Production build created (`yarn build`)
- [ ] Files uploaded to GoDaddy server
- [ ] Node.js 18+ installed on server
- [ ] Dependencies installed (`yarn install` or `npm install`)
- [ ] Server started (`yarn start` or `pm2 start`)
- [ ] Reverse proxy configured (Nginx/Apache)
- [ ] Domain pointing to server
- [ ] Website accessible at https://www.tanti.co/

---

## 🔧 Server Requirements

Your GoDaddy server needs:
- ✅ **Node.js 18+** (check: `node --version`)
- ✅ **Yarn or npm** installed
- ✅ **PM2** (recommended for keeping site running)
- ✅ **Nginx or Apache** (for reverse proxy)
- ✅ **SSH access** (for deployment)

---

## 🆘 Troubleshooting

### Site Not Loading?
1. Check if Node.js is running: `pm2 list`
2. Check server logs: `pm2 logs tanti-website`
3. Verify port 3000 is accessible: `netstat -tulpn | grep 3000`
4. Check Nginx/Apache configuration

### Build Errors?
1. Check Node.js version: `node --version` (needs 18+)
2. Clear cache: `rm -rf .next node_modules`
3. Reinstall: `yarn install` or `npm install`
4. Rebuild: `yarn build` or `npm run build`

### Port Already in Use?
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

---

## 📝 Important Notes

1. **API Routes**: Your site has `/api/tanti-media` which requires Node.js server
2. **Cannot use static hosting** unless you remove the API route
3. **Standalone build** includes all dependencies - no need for `node_modules` on server
4. **PM2** keeps your site running 24/7 and restarts on server reboot

---

## ✅ Your Website is Ready!

After following these steps, your website will be live at:
- **https://www.tanti.co/**
- **https://tanti.co/**

All optimizations and fixes are included in this build! 🎉



