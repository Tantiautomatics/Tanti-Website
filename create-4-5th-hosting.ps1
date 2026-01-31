# Create "4-5th hosting" - GoDaddy-ready folder with ALL pages and features
# Source: trial hosting/out (complete Next.js static export with contact, commercial, company, abb-free-at-home, etc.)

$ErrorActionPreference = "Stop"
$root = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
$packageName = "4-5th hosting"
$packagePath = Join-Path $root $packageName
$sourcePath = Join-Path $root "trial hosting\out"

if (-not (Test-Path $sourcePath)) {
    Write-Host "ERROR: Source folder 'trial hosting\out' not found. Run a full build first (npm run build) and copy out to trial hosting\out, or ensure that folder exists." -ForegroundColor Red
    exit 1
}

if (Test-Path $packagePath) {
    Remove-Item $packagePath -Recurse -Force
}
New-Item -ItemType Directory -Path $packagePath -Force | Out-Null

Write-Host "Copying full export to '$packageName'..." -ForegroundColor Cyan
Copy-Item -Path "$sourcePath\*" -Destination $packagePath -Recurse -Force

# Hardened .htaccess - CRITICAL: _next and existing files pass through first (fixes 403 + ChunkLoadError)
$htaccess = @"
# 4-5th hosting | GoDaddy static - no 403, no ChunkLoadError, all pages
# CRITICAL: _next and existing files must pass through first

RewriteEngine On
RewriteBase /

# FIRST: Pass through _next and existing files (fixes ChunkLoadError + 403)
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

# 404.html - create from not-found if missing
$404Path = Join-Path $packagePath "404.html"
if (-not (Test-Path $404Path)) {
    $indexPath = Join-Path $packagePath "index.html"
    if (Test-Path $indexPath) {
        Copy-Item $indexPath $404Path -Force
        Write-Host "Created 404.html from index (customize if needed)." -ForegroundColor Yellow
    }
}

$readme = @"
4-5th hosting - GoDaddy deployment (all pages included)
========================================================

PAGES INCLUDED: index, contact, commercial, company, abb-free-at-home, solutions,
residential, solar, video-door-phone, mep, legrand-iot, faqs, projects, digital-marketing,
copyright, terms-and-conditions, switching, residential-*, solar-*, products/controls, 404.

UPLOAD:
1. Upload ALL contents of this folder to public_html (or your domain root).
2. CRITICAL: Upload the entire _next folder (keep structure: _next/static/chunks/...).
   Without it you get "ChunkLoadError" and "Application error".
3. Ensure .htaccess is uploaded (enable "Show hidden files" in FTP/cPanel).

VERIFY:
- Home: https://yoursite.com/
- Contact: https://yoursite.com/contact
- Commercial: https://yoursite.com/commercial
- Company: https://yoursite.com/company
- ABB Free@Home: https://yoursite.com/abb-free-at-home
- Test JS: https://yoursite.com/_next/static/chunks/app/page-33848d9edc0107e7.js (should load)

If 403 on _next: Ask GoDaddy for AllowOverride All for public_html.
"@
Set-Content (Join-Path $packagePath "README-GODADDY.txt") -Value $readme -Encoding UTF8

Set-Content (Join-Path $packagePath "DEPLOY-CHECKLIST.txt") -Value @"
4-5th hosting - DEPLOY CHECKLIST
================================
[ ] Upload entire folder contents to public_html
[ ] _next folder uploaded completely (all .js, .css, .woff2)
[ ] .htaccess present in root (show hidden files if needed)
[ ] Test: yoursite.com/ → home loads
[ ] Test: yoursite.com/contact → contact page
[ ] Test: yoursite.com/commercial → commercial page
[ ] Test: yoursite.com/_next/static/chunks/... (one .js) → file loads (no 403)
[ ] If 403: Enable AllowOverride All; check no firewall blocking .js
"@ -Encoding UTF8

Write-Host "Created '$packageName' with all pages and GoDaddy-ready config." -ForegroundColor Green
Write-Host "Path: $packagePath" -ForegroundColor Yellow