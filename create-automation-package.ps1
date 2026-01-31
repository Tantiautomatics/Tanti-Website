# Create "automation" GoDaddy deployment folder - ready to host without errors
# Copies full package from "Tanti - make people life easy" and adds automation .htaccess

$ErrorActionPreference = "Stop"
$root = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
$packageName = "automation"
$packagePath = Join-Path $root $packageName
$sourcePath = Join-Path $root "Tanti - make people life easy"

if (-not (Test-Path $sourcePath)) {
    Write-Host "ERROR: Source folder 'Tanti - make people life easy' not found. Run create-tanti-godaddy-package.ps1 first or ensure that folder exists." -ForegroundColor Red
    exit 1
}

if (Test-Path $packagePath) {
    Remove-Item $packagePath -Recurse -Force
}
New-Item -ItemType Directory -Path $packagePath -Force | Out-Null

Write-Host "Copying full package to '$packageName'..." -ForegroundColor Cyan
Copy-Item -Path "$sourcePath\*" -Destination $packagePath -Recurse -Force

# Overwrite .htaccess with automation branding
$htaccess = @"
# automation | GoDaddy static hosting - no Connection closed, no 403
# CRITICAL: _next and existing files must pass through first

RewriteEngine On
RewriteBase /

# FIRST: Pass through _next and existing files (fixes ChunkLoadError + 403 + Connection closed)
RewriteCond %{REQUEST_URI} ^/_next/ [OR]
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

DirectoryIndex index.html index.htm
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.*)$ `$1.html [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.+)/$ `$1.html [L]
ErrorDocument 404 /404.html

<IfModule mod_headers.c>
    Header set X-Content-Type-Options "nosniff"
    Header set X-Frame-Options "SAMEORIGIN"
    Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/css application/javascript application/json
</IfModule>
Options -Indexes
"@
Set-Content (Join-Path $packagePath ".htaccess") -Value $htaccess -Encoding ASCII

Set-Content (Join-Path $packagePath "DEPLOY-CHECKLIST.txt") -Value @"
automation - DEPLOY TO GODADDY (no errors)
=========================================

1. Upload ALL contents of this folder to public_html:
   - index.html, all .html, entire _next folder, .htaccess, images, videos

2. CRITICAL: Upload the full _next folder (keep structure: _next/static/chunks/app/...).
   Without it you get "Application error" and "Connection closed".

3. After upload, test: https://www.tanti.co/_next/static/chunks/app/page-33848d9edc0107e7.js
   If it loads (shows JS), the site will work.

4. If you see 403: Ensure .htaccess is uploaded; ask GoDaddy for AllowOverride All.
"@ -Encoding UTF8

Write-Host "Created '$packageName' folder. Upload its contents to GoDaddy public_html." -ForegroundColor Green
Write-Host "Path: $packagePath" -ForegroundColor Yellow
