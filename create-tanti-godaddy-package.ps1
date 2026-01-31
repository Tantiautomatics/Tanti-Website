# Create "smart build" GoDaddy deployment folder
# Run from project root after: npm run build

$ErrorActionPreference = "Stop"
$root = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
$packageName = "smart build"
$packagePath = Join-Path $root $packageName
$outPath = Join-Path $root "out"

if (-not (Test-Path $outPath)) {
    Write-Host "ERROR: Run 'npm run build' first. Folder 'out' not found." -ForegroundColor Red
    exit 1
}

if (Test-Path $packagePath) {
    Remove-Item $packagePath -Recurse -Force
}
New-Item -ItemType Directory -Path $packagePath -Force | Out-Null

Write-Host "Copying static export to '$packageName'..." -ForegroundColor Cyan
Copy-Item -Path "$outPath\*" -Destination $packagePath -Recurse -Force

# Create index.html for root (Next.js static export sometimes omits it)
$solutionsPath = Join-Path $packagePath "solutions.html"
if (-not (Test-Path $solutionsPath)) { $solutionsPath = Join-Path $packagePath "solutions\index.html" }
if (-not (Test-Path $solutionsPath)) { $solutionsPath = Join-Path $packagePath "residential.html" }
if (-not (Test-Path $solutionsPath)) { $solutionsPath = Join-Path $packagePath "solar.html" }
$fallbackFolder = Join-Path $root "Tanti - make people life easy"
if (-not (Test-Path $solutionsPath) -and (Test-Path $fallbackFolder)) {
    Write-Host "No HTML in out - copying full package from 'Tanti - make people life easy'..." -ForegroundColor Yellow
    Copy-Item -Path "$fallbackFolder\*" -Destination $packagePath -Recurse -Force
    $solutionsPath = Join-Path $packagePath "solutions.html"
}
if (Test-Path $solutionsPath) {
$solutionsHtml = [System.IO.File]::ReadAllText($solutionsPath)
$indexHtml = $solutionsHtml `
    -replace '/_next/static/chunks/app/solutions/page-36856585c8ad823b\.js', '/_next/static/chunks/app/page-33848d9edc0107e7.js' `
    -replace '<script src="/_next/static/chunks/app/solutions/loading-[^"]+\.js" async=""></script>\s*', '' `
    -replace '\["","solutions"\]', '["",""]' `
    -replace 'static/chunks/app/solutions/page-36856585c8ad823b\.js', 'static/chunks/app/page-33848d9edc0107e7.js' `
    -replace 'static/chunks/app/solutions/loading-9ba7285489f51574\.js', ''
$indexHtml = $indexHtml -replace 'static/chunks/app/solutions/page-36856585c8ad823b\.js', 'static/chunks/app/page-33848d9edc0107e7.js'
[System.IO.File]::WriteAllText((Join-Path $packagePath "index.html"), $indexHtml)
Write-Host "Created index.html for home page." -ForegroundColor Green
} else {
    Write-Host "WARNING: No solutions.html in out or fallback - index.html not created. Copy HTML from 'Tanti - make people life easy' if needed." -ForegroundColor Yellow
}

# .htaccess for GoDaddy Apache - serve static HTML, no 403 on _next or assets
$htaccess = @"
# smart build | GoDaddy static hosting
# CRITICAL: _next folder and .js/.css must be allowed (no 403)

RewriteEngine On
RewriteBase /

# FIRST: Pass through _next and existing files - never block JS/CSS (fixes ChunkLoadError + 403)
RewriteCond %{REQUEST_URI} ^/_next/ [OR]
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# Default directory index
DirectoryIndex index.html index.htm

# If request has no file extension and path.html exists, serve it (clean URLs)
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.*)$ $1.html [L]

# Trailing slash: /contact/ -> /contact.html if exists
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.+)/$ $1.html [L]

# 404 handler if 404.html exists
ErrorDocument 404 /404.html

# Security headers (prevent client access denied / MIME issues)
<IfModule mod_headers.c>
    Header set X-Content-Type-Options "nosniff"
    Header set X-Frame-Options "SAMEORIGIN"
    Header set X-XSS-Protection "1; mode=block"
    Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>

# Compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/webp "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
</IfModule>

Options -Indexes
"@
Set-Content (Join-Path $packagePath ".htaccess") -Value $htaccess -Encoding ASCII
Write-Host "Created .htaccess." -ForegroundColor Green

# README for GoDaddy upload
$readme = @"
# smart build | GoDaddy deployment

## Upload instructions

1. Log in to GoDaddy → cPanel (or File Manager).
2. Go to public_html (or your domain root folder).
3. Upload ALL contents of this folder:
   - index.html (home page)
   - All .html pages (contact, solutions, residential, etc.)
   - _next/ folder (keep structure: _next/static/chunks/...)
   - All images, videos, .svg, .webmanifest, .json from the root
4. Upload .htaccess to the same root (enable "Show hidden files" if needed).

## After upload – checklist

- [ ] Home page (/) loads without "client access denied"
- [ ] All menu links work (Residential, Commercial, Solar, Solutions, Contact, etc.)
- [ ] Direct URL to any page works (e.g. yoursite.com/contact, yoursite.com/solar)
- [ ] Images and videos load
- [ ] No 403/404 for _next/static/ files
- [ ] SSL (HTTPS) is enabled in GoDaddy if you use a custom domain

## If you see "client access denied" or 403

- Ensure .htaccess is uploaded and not blocked by GoDaddy.
- In cPanel, check "Indexes" and that no rule blocks _next or .html.
- Contact GoDaddy support to allow .htaccess overrides (AllowOverride All).

## Folder contents

- index.html = home page
- *.html = other pages (contact, solutions, residential, etc.)
- _next/ = JavaScript and CSS (required – do not delete)
- .htaccess = Apache rules for clean URLs and security
"@
Set-Content (Join-Path $packagePath "README-GODADDY.txt") -Value $readme -Encoding UTF8
Write-Host "Created README-GODADDY.txt." -ForegroundColor Green

# Deploy checklist - CRITICAL for ChunkLoadError / 403
$checklist = @"
CRITICAL - READ BEFORE UPLOADING TO GODADDY
===========================================

1. UPLOAD THE ENTIRE _next FOLDER
   - The site WILL NOT work without it (Application error / ChunkLoadError).
   - Upload _next with FULL structure: _next/static/chunks/app/...
   - Do NOT skip _next.

2. UPLOAD TO public_html: index.html, all .html, entire _next, all images/videos, .htaccess

3. VERIFY: Open https://www.tanti.co/_next/static/chunks/app/page-33848d9edc0107e7.js
   - If it loads (shows JS), the site will work. If 403/404, _next was not uploaded or is blocked.

4. IF 403 ON _next: Ensure .htaccess is uploaded; ask GoDaddy for AllowOverride All.
"@
Set-Content (Join-Path $packagePath "DEPLOY-CHECKLIST.txt") -Value $checklist -Encoding UTF8
Write-Host "Created DEPLOY-CHECKLIST.txt." -ForegroundColor Green

Write-Host "`nDone. Deployment folder: $packagePath" -ForegroundColor Green
Write-Host "Upload entire folder contents to GoDaddy public_html (or your domain root)." -ForegroundColor Yellow
