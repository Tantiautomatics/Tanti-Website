# Redeploy to GoDaddy - Step by Step Guide

## Quick Redeployment Steps

Since you've deployed to GoDaddy before, follow these steps to redeploy your updates:

### Method 1: If you have SSH/VPS Access (Node.js Server)

**This is the easiest method if you have SSH access to your GoDaddy server.**

#### Step 1: Commit Your Changes
```bash
git add -A
git commit -m "Update: Fix errors, add video door phone page, update ABB F@H"
git push origin main
```

#### Step 2: SSH into Your GoDaddy Server
```bash
ssh username@your-server-ip
# or
ssh username@tanti.co
```

#### Step 3: Navigate to Your Website Directory
```bash
cd /var/www/tanti-website
# or wherever your website files are located
```

#### Step 4: Pull Latest Changes
```bash
git pull origin main
```

#### Step 5: Install Dependencies (if package.json changed)
```bash
yarn install
# or
npm install
```

#### Step 6: Build the Project
```bash
yarn build
```

#### Step 7: Restart the Application
```bash
# If using PM2:
pm2 restart tanti-website

# Or if using systemd:
sudo systemctl restart tanti-website

# Or if running directly:
pkill -f "next start"
yarn start &
```

**Done!** Your updated website should now be live.

---

### Method 2: If you use FTP/File Manager (Static Files)

**If you previously uploaded static files via FTP:**

#### Step 1: Build for Static Export
First, we need to check if your site can be exported as static files. Since you have API routes (`/api/tanti-media`), we'll need to handle this carefully.

**Option A: If you don't need the API route:**
1. Update `next.config.js` to add:
   ```javascript
   output: 'export',
   ```
2. Build:
   ```bash
   yarn build
   ```
3. Upload the `out` folder contents to GoDaddy's `public_html` via FTP

**Option B: If you need the API route:**
You'll need VPS/SSH access (use Method 1 above).

---

### Method 3: If you use Git on GoDaddy Server

**If your GoDaddy server has Git installed:**

1. **SSH into server:**
   ```bash
   ssh username@your-server
   ```

2. **Navigate to website directory:**
   ```bash
   cd /path/to/your/website
   ```

3. **Pull and rebuild:**
   ```bash
   git pull origin main
   yarn install
   yarn build
   pm2 restart tanti-website  # or your process manager
   ```

---

## Pre-Deployment Checklist

Before redeploying, ensure:

- ✅ All changes are committed to Git
- ✅ Production build works locally (`yarn build`)
- ✅ No errors in the build output
- ✅ Test the site locally (`yarn start`)

## Current Changes Ready to Deploy

The following updates are ready:

1. ✅ Fixed all hydration errors
2. ✅ Fixed manifest file errors (500 errors)
3. ✅ Fixed placeholder image errors (400 errors)
4. ✅ Added new Video Door Phone page (`/video-door-phone`)
5. ✅ Updated ABB Free@Home page with new content
6. ✅ Fixed navigation routing
7. ✅ Removed `/residential` page
8. ✅ Performance optimizations

## Troubleshooting

**If build fails on server:**
- Check Node.js version: `node --version` (needs Node 18+)
- Check if all dependencies are installed: `yarn install`
- Check server logs: `pm2 logs` or `journalctl -u tanti-website`

**If site doesn't update:**
- Clear browser cache
- Check if PM2/process manager restarted correctly
- Verify files were updated: `ls -la` in website directory

**If you get permission errors:**
- Check file permissions: `chmod -R 755 /path/to/website`
- Check ownership: `chown -R username:username /path/to/website`

## Need Your Current Setup Info?

To provide more specific instructions, I need to know:

1. **Do you have SSH access to your GoDaddy server?**
2. **What method did you use to deploy the first time?** (FTP, Git, cPanel, etc.)
3. **Is your GoDaddy hosting a VPS or shared hosting?**

Once you provide this info, I can give you exact commands for your setup!



