# GoDaddy Complete Deployment Package Creator
# This script creates a complete deployment package with EVERYTHING needed

Write-Host "🚀 Creating Complete GoDaddy Deployment Package..." -ForegroundColor Green

$packageName = "godaddy-complete-deployment"
$packagePath = Join-Path $PSScriptRoot $packageName

# Remove existing package if it exists
if (Test-Path $packagePath) {
    Write-Host "Removing existing package..." -ForegroundColor Yellow
    Remove-Item $packagePath -Recurse -Force
}

# Create package directory
New-Item -ItemType Directory -Path $packagePath -Force | Out-Null
Write-Host "✅ Created package directory: $packageName" -ForegroundColor Green

# Step 1: Build the project
Write-Host "`n📦 Building Next.js project..." -ForegroundColor Cyan
yarn build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}

# Step 2: Copy everything from 'out' folder (static export)
Write-Host "`n📋 Copying static export files..." -ForegroundColor Cyan
$outPath = Join-Path $PSScriptRoot "out"
if (Test-Path $outPath) {
    Copy-Item -Path "$outPath\*" -Destination $packagePath -Recurse -Force
    Write-Host "✅ Copied all static export files" -ForegroundColor Green
} else {
    Write-Host "❌ 'out' folder not found! Run 'yarn build' first." -ForegroundColor Red
    exit 1
}

# Step 3: Copy .htaccess file
Write-Host "`n📄 Copying .htaccess file..." -ForegroundColor Cyan
$htaccessSource = Join-Path $PSScriptRoot "godaddy-deploy-ready\.htaccess"
if (Test-Path $htaccessSource) {
    Copy-Item -Path $htaccessSource -Destination $packagePath -Force
    Write-Host "✅ Copied .htaccess" -ForegroundColor Green
} else {
    Write-Host "⚠️  .htaccess not found, creating default..." -ForegroundColor Yellow
    # Create default .htaccess
    $htaccessContent = @"
# GoDaddy Shared Hosting Configuration
RewriteEngine On
RewriteBase /

# Handle Next.js static export routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.*)$ $1.html [L]

# Remove .html extension from URLs
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} ^/(.+)/$
RewriteCond %{DOCUMENT_ROOT}/%1.html -f
RewriteRule ^(.+)/$ /$1.html [L]

# Security Headers
<IfModule mod_headers.c>
    Header set X-Content-Type-Options "nosniff"
    Header set X-Frame-Options "SAMEORIGIN"
    Header set X-XSS-Protection "1; mode=block"
    Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>

# Enable Compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Cache Control
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/webp "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
    ExpiresByType video/mp4 "access plus 1 year"
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
    ExpiresByType text/html "access plus 0 seconds"
</IfModule>

# Prevent directory browsing
Options -Indexes
"@
    Set-Content -Path (Join-Path $packagePath ".htaccess") -Value $htaccessContent
}

# Step 4: Copy all public files (if not already in out)
Write-Host "`n🖼️  Ensuring all public assets are included..." -ForegroundColor Cyan
$publicPath = Join-Path $PSScriptRoot "public"
if (Test-Path $publicPath) {
    # Copy any missing files from public to package
    Get-ChildItem -Path $publicPath -Recurse -File | ForEach-Object {
        $relativePath = $_.FullName.Substring($publicPath.Length + 1)
        $destPath = Join-Path $packagePath $relativePath
        $destDir = Split-Path $destPath -Parent
        
        if (-not (Test-Path $destPath)) {
            if (-not (Test-Path $destDir)) {
                New-Item -ItemType Directory -Path $destDir -Force | Out-Null
            }
            Copy-Item -Path $_.FullName -Destination $destPath -Force
        }
    }
    Write-Host "✅ Verified all public assets" -ForegroundColor Green
}

# Step 5: Create deployment instructions
Write-Host "`n📝 Creating deployment instructions..." -ForegroundColor Cyan
$instructions = @"
# 🚀 GoDaddy Deployment Package - COMPLETE PACKAGE

## ✅ What's Included

This package contains EVERYTHING you need to deploy to GoDaddy:

✅ All HTML pages (static export)
✅ All JavaScript files (_next/static)
✅ All CSS files (_next/static)
✅ All images and media files
✅ All videos
✅ .htaccess configuration file
✅ All fonts and assets

## 📤 How to Deploy to GoDaddy

### Step 1: Upload All Files

1. Login to GoDaddy File Manager (cPanel)
2. Navigate to your domain's public_html folder (or www folder)
3. Upload ALL files and folders from this package:
   - Upload everything in this folder
   - Make sure to preserve folder structure
   - Include hidden files (.htaccess)

### Step 2: Verify .htaccess File

1. Make sure .htaccess file is uploaded
2. If .htaccess is hidden, enable "Show Hidden Files" in File Manager
3. Verify .htaccess permissions (should be 644)

### Step 3: Test Your Website

1. Visit your domain: https://yourdomain.com
2. Test navigation between pages
3. Verify images and videos load correctly
4. Test on mobile devices

## 📁 Folder Structure

After upload, your public_html should look like:

public_html/
├── .htaccess
├── index.html
├── _next/
│   └── static/
│       ├── chunks/
│       ├── css/
│       └── media/
├── tanti/
│   └── [all project images]
├── [all HTML pages]
└── [all public assets]

## ⚠️ Important Notes

1. **Upload Everything**: Don't skip any files or folders
2. **Preserve Structure**: Keep folder structure exactly as is
3. **.htaccess Required**: This file handles routing - don't delete it
4. **No Node.js Needed**: This is a static site - works on shared hosting

## 🔧 Troubleshooting

### 404 Errors
- Check .htaccess file is uploaded
- Verify file permissions (644 for files, 755 for folders)
- Clear browser cache

### Images Not Loading
- Verify all files in public/ folder are uploaded
- Check file paths are correct
- Verify file permissions

### Routing Issues
- Ensure .htaccess is in root directory
- Check RewriteEngine is enabled on server
- Verify mod_rewrite is enabled

## 📞 Support

If you encounter issues:
1. Check GoDaddy error logs
2. Verify all files uploaded correctly
3. Check file permissions
4. Test .htaccess syntax

## ✅ Deployment Checklist

- [ ] All files uploaded to public_html
- [ ] .htaccess file uploaded and visible
- [ ] Folder structure preserved
- [ ] File permissions set correctly (644/755)
- [ ] Website loads at domain root
- [ ] All pages navigate correctly
- [ ] Images and videos load
- [ ] Mobile version works

---

**Package Created:** $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")
**Total Files:** $(Get-ChildItem -Path $packagePath -Recurse -File | Measure-Object).Count
"@

Set-Content -Path (Join-Path $packagePath "DEPLOYMENT_INSTRUCTIONS.txt") -Value $instructions

# Step 6: Create file list
Write-Host "`n📊 Creating file inventory..." -ForegroundColor Cyan
$fileList = Get-ChildItem -Path $packagePath -Recurse -File | 
    Select-Object FullName, Length | 
    ForEach-Object {
        $relativePath = $_.FullName.Substring($packagePath.Length + 1)
        "$relativePath ($([math]::Round($_.Length / 1KB, 2)) KB)"
    }
Set-Content -Path (Join-Path $packagePath "FILE_LIST.txt") -Value ($fileList -join "`n")

# Step 7: Calculate total size
$totalSize = (Get-ChildItem -Path $packagePath -Recurse -File | Measure-Object -Property Length -Sum).Sum
$totalSizeMB = [math]::Round($totalSize / 1MB, 2)
$fileCount = (Get-ChildItem -Path $packagePath -Recurse -File | Measure-Object).Count

Write-Host "`n✅ Package Created Successfully!" -ForegroundColor Green
Write-Host "📦 Package Location: $packagePath" -ForegroundColor Cyan
Write-Host "📊 Total Files: $fileCount" -ForegroundColor Cyan
Write-Host "💾 Total Size: $totalSizeMB MB" -ForegroundColor Cyan
Write-Host "`n📝 Next Steps:" -ForegroundColor Yellow
Write-Host "1. Zip the '$packageName' folder" -ForegroundColor White
Write-Host "2. Upload to GoDaddy File Manager" -ForegroundColor White
Write-Host "3. Extract in public_html folder" -ForegroundColor White
Write-Host "4. Follow DEPLOYMENT_INSTRUCTIONS.txt" -ForegroundColor White
