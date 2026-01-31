# PowerShell Script to Create GoDaddy Deployment Package
# Run this script to create a ready-to-upload folder for GoDaddy

Write-Host "🚀 Creating GoDaddy Deployment Package..." -ForegroundColor Cyan

# Step 1: Build the project
Write-Host "`n📦 Step 1: Building production version..." -ForegroundColor Yellow
yarn build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed! Please fix errors and try again." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Build successful!" -ForegroundColor Green

# Step 2: Create deployment folder
$deployFolder = "godaddy-deploy-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
Write-Host "`n📁 Step 2: Creating deployment folder: $deployFolder" -ForegroundColor Yellow

New-Item -ItemType Directory -Path $deployFolder -Force | Out-Null

# Step 3: Copy required files
Write-Host "`n📋 Step 3: Copying files..." -ForegroundColor Yellow

# Copy standalone build
if (Test-Path ".next/standalone") {
    Write-Host "  ✅ Copying .next/standalone..." -ForegroundColor Green
    Copy-Item -Path ".next/standalone" -Destination "$deployFolder/.next/standalone" -Recurse -Force
} else {
    Write-Host "  ⚠️ Standalone build not found - copying full .next folder..." -ForegroundColor Yellow
    Copy-Item -Path ".next" -Destination "$deployFolder/.next" -Recurse -Force
}

# Copy static files
Write-Host "  ✅ Copying .next/static..." -ForegroundColor Green
if (Test-Path ".next/static") {
    New-Item -ItemType Directory -Path "$deployFolder/.next" -Force | Out-Null
    Copy-Item -Path ".next/static" -Destination "$deployFolder/.next/static" -Recurse -Force
}

# Copy public folder
Write-Host "  ✅ Copying public folder..." -ForegroundColor Green
Copy-Item -Path "public" -Destination "$deployFolder/public" -Recurse -Force

# Copy configuration files
Write-Host "  ✅ Copying configuration files..." -ForegroundColor Green
Copy-Item -Path "package.json" -Destination "$deployFolder/package.json" -Force
Copy-Item -Path "next.config.js" -Destination "$deployFolder/next.config.js" -Force
Copy-Item -Path "tsconfig.json" -Destination "$deployFolder/tsconfig.json" -Force -ErrorAction SilentlyContinue

# Copy deployment instructions
Write-Host "  ✅ Copying deployment instructions..." -ForegroundColor Green
Copy-Item -Path "DEPLOY_PACKAGE_INSTRUCTIONS.md" -Destination "$deployFolder/README.md" -Force

# Step 4: Create start script
Write-Host "`n📝 Step 4: Creating start script..." -ForegroundColor Yellow
$startScript = @"
#!/bin/bash
# Start script for GoDaddy deployment

cd `$(dirname `$0)

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=`$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ `$NODE_VERSION -lt 18 ]; then
    echo "❌ Node.js version must be 18 or higher. Current version: `$(node -v)"
    exit 1
fi

# Start the server
if [ -d ".next/standalone" ]; then
    echo "🚀 Starting server from standalone build..."
    cd .next/standalone
    node server.js
else
    echo "🚀 Starting server..."
    yarn start
fi
"@

$startScript | Out-File -FilePath "$deployFolder/start.sh" -Encoding UTF8

# Step 5: Create PM2 ecosystem file
Write-Host "  ✅ Creating PM2 configuration..." -ForegroundColor Green
$pm2Config = @{
    apps = @(
        @{
            name = "tanti-website"
            script = if (Test-Path ".next/standalone") { ".next/standalone/server.js" } else { "node_modules/next/dist/bin/next" }
            args = "start"
            cwd = "."
            instances = 1
            exec_mode = "fork"
            env = @{
                NODE_ENV = "production"
                PORT = 3000
            }
        }
    )
} | ConvertTo-Json -Depth 10

$pm2Config | Out-File -FilePath "$deployFolder/ecosystem.config.json" -Encoding UTF8

# Step 6: Create package info
Write-Host "`n📊 Step 6: Creating package info..." -ForegroundColor Yellow
$packageInfo = @"
# GoDaddy Deployment Package
Created: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')

## Package Contents:
- .next/standalone/ - Standalone build (all dependencies included)
- .next/static/ - Static assets
- public/ - Public files
- package.json - Dependencies
- next.config.js - Next.js configuration
- start.sh - Start script
- ecosystem.config.json - PM2 configuration

## Quick Start:
1. Upload this entire folder to your GoDaddy server
2. SSH into your server
3. Navigate to the uploaded folder
4. Run: chmod +x start.sh
5. Run: ./start.sh
   OR
   Run: pm2 start ecosystem.config.json

See README.md for detailed instructions.
"@

$packageInfo | Out-File -FilePath "$deployFolder/PACKAGE_INFO.txt" -Encoding UTF8

# Step 7: Calculate package size
Write-Host "`n📦 Package created successfully!" -ForegroundColor Green
$packageSize = (Get-ChildItem -Path $deployFolder -Recurse -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum).Sum / 1MB
Write-Host "📊 Package size: $([math]::Round($packageSize, 2)) MB" -ForegroundColor Cyan

Write-Host "`n✅ Deployment package ready: $deployFolder" -ForegroundColor Green
Write-Host "`n📋 Next steps:" -ForegroundColor Yellow
Write-Host "1. Upload the '$deployFolder' folder to your GoDaddy server" -ForegroundColor White
Write-Host "2. Follow instructions in $deployFolder/README.md" -ForegroundColor White
Write-Host "`n🚀 Ready to deploy!" -ForegroundColor Green



