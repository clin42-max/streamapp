# StreamStudio AI - Windows MSI Build Script
# Run this script to build the Windows MSI installer

param(
    [string]$Version = "1.0.0",
    [switch]$SkipClientBuild,
    [switch]$SkipServerBuild,
    [switch]$Clean
)

$ErrorActionPreference = "Stop"
$RootDir = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$ClientDir = Join-Path $RootDir "client"
$ServerDir = Join-Path $RootDir "server"
$DesktopDir = Join-Path $RootDir "desktop"
$ReleaseDir = Join-Path $DesktopDir "release"
$RTMPDir = Join-Path $RootDir "rtmp\bin\windows"

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  StreamStudio AI - Windows MSI Builder" -ForegroundColor Cyan
Write-Host "  Version: $Version" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan

# ---- Step 1: Clean ----
if ($Clean) {
    Write-Host "`n[1/7] Cleaning build artifacts..." -ForegroundColor Yellow
    if (Test-Path $ReleaseDir) { Remove-Item $ReleaseDir -Recurse -Force }
    if (Test-Path (Join-Path $DesktopDir "dist")) { Remove-Item (Join-Path $DesktopDir "dist") -Recurse -Force }
    Write-Host "  Clean complete." -ForegroundColor Green
}

# ---- Step 2: Check dependencies ----
Write-Host "`n[2/7] Checking dependencies..." -ForegroundColor Yellow

# Check Node.js
try {
    $nodeVersion = node --version
    Write-Host "  Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "  ERROR: Node.js not found. Please install Node.js 18+" -ForegroundColor Red
    exit 1
}

# Check npm
try {
    $npmVersion = npm --version
    Write-Host "  npm: v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host "  ERROR: npm not found" -ForegroundColor Red
    exit 1
}

# Check electron-builder
$ebInstalled = npm list -g electron-builder 2>$null
if (-not $ebInstalled) {
    Write-Host "  Installing electron-builder globally..." -ForegroundColor Yellow
    npm install -g electron-builder
}

Write-Host "  All dependencies found." -ForegroundColor Green

# ---- Step 3: Download MediaMTX ----
Write-Host "`n[3/7] Setting up MediaMTX RTMP server..." -ForegroundColor Yellow

if (-not (Test-Path $RTMPDir)) { New-Item -ItemType Directory -Path $RTMPDir -Force | Out-Null }

$mediamtxExe = Join-Path $RTMPDir "mediamtx.exe"
if (-not (Test-Path $mediamtxExe)) {
    Write-Host "  Downloading MediaMTX for Windows..." -ForegroundColor Yellow
    $downloadUrl = "https://github.com/bluenviron/mediamtx/releases/download/v1.9.0/mediamtx_v1.9.0_windows_amd64.zip"
    $zipPath = Join-Path $env:TEMP "mediamtx.zip"
    
    try {
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        Invoke-WebRequest -Uri $downloadUrl -OutFile $zipPath -UseBasicParsing
        
        Write-Host "  Extracting MediaMTX..." -ForegroundColor Yellow
        Expand-Archive -Path $zipPath -DestinationPath $RTMPDir -Force
        
        # Move files from subdirectory if needed
        $subDir = Get-ChildItem -Path $RTMPDir -Directory | Where-Object { $_.Name -like "mediamtx*" } | Select-Object -First 1
        if ($subDir) {
            Get-ChildItem -Path $subDir.FullName | Move-Item -Destination $RTMPDir -Force
            Remove-Item $subDir.FullName -Force
        }
        
        Remove-Item $zipPath -Force -ErrorAction SilentlyContinue
        Write-Host "  MediaMTX downloaded successfully." -ForegroundColor Green
    } catch {
        Write-Host "  WARNING: Could not download MediaMTX. RTMP server won't be bundled." -ForegroundColor Yellow
        Write-Host "  Download manually from: https://github.com/bluenviron/mediamtx/releases" -ForegroundColor Yellow
    }
} else {
    Write-Host "  MediaMTX already present." -ForegroundColor Green
}

# Copy config
$rtmpConfig = Join-Path $RootDir "desktop\resources\mediamtx.yml"
if (Test-Path $rtmpConfig) {
    Copy-Item $rtmpConfig -Destination $RTMPDir -Force
}

# ---- Step 4: Build client ----
if (-not $SkipClientBuild) {
    Write-Host "`n[4/7] Building client (React + Vite)..." -ForegroundColor Yellow
    
    Push-Location $ClientDir
    
    if (-not (Test-Path "node_modules")) {
        Write-Host "  Installing client dependencies..." -ForegroundColor Yellow
        npm install
    }
    
    Write-Host "  Building production bundle..." -ForegroundColor Yellow
    npm run build
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: Client build failed!" -ForegroundColor Red
        Pop-Location
        exit 1
    }
    
    Pop-Location
    Write-Host "  Client build complete." -ForegroundColor Green
} else {
    Write-Host "`n[4/7] Skipping client build (already built)" -ForegroundColor Yellow
}

# ---- Step 5: Verify desktop app ----
Write-Host "`n[5/7] Verifying Electron desktop app..." -ForegroundColor Yellow

Push-Location $DesktopDir

# Update version
$packageJson = Join-Path $DesktopDir "package.json"
$pkg = Get-Content $packageJson -Raw | ConvertFrom-Json
$pkg.version = $Version
$pkg | ConvertTo-Json -Depth 10 | Set-Content $packageJson

# Verify dist/main.js exists
if (-not (Test-Path (Join-Path $DesktopDir "dist\main.js"))) {
    Write-Host "  ERROR: dist/main.js not found! Desktop app not compiled." -ForegroundColor Red
    Pop-Location
    exit 1
}

Pop-Location
Write-Host "  Desktop app verified." -ForegroundColor Green

# ---- Step 6: Create MSI installer ----
Write-Host "`n[6/7] Building MSI installer..." -ForegroundColor Yellow

Push-Location $DesktopDir

Write-Host "  Running electron-builder..." -ForegroundColor Yellow
npx electron-builder --win msi --x64

if ($LASTEXITCODE -ne 0) {
    Write-Host "  ERROR: MSI build failed!" -ForegroundColor Red
    Pop-Location
    exit 1
}

Pop-Location
Write-Host "  MSI installer built." -ForegroundColor Green

# ---- Step 7: Create NSIS installer too ----
Write-Host "`n[7/7] Building NSIS installer (alternate)..." -ForegroundColor Yellow

Push-Location $DesktopDir
npx electron-builder --win nsis --x64
Pop-Location
Write-Host "  NSIS installer built." -ForegroundColor Green

# ---- Summary ----
Write-Host "`n============================================" -ForegroundColor Cyan
Write-Host "  BUILD COMPLETE!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

$msiFiles = Get-ChildItem -Path $ReleaseDir -Filter "*.msi" -ErrorAction SilentlyContinue
$nsisFiles = Get-ChildItem -Path $ReleaseDir -Filter "*.exe" -ErrorAction SilentlyContinue

Write-Host "Output files:" -ForegroundColor White
if ($msiFiles) {
    $msiFiles | ForEach-Object {
        Write-Host "  MSI: $($_.FullName)" -ForegroundColor Green
        Write-Host "       Size: $([math]::Round($_.Length / 1MB, 1)) MB" -ForegroundColor Gray
    }
}
if ($nsisFiles) {
    $nsisFiles | ForEach-Object {
        Write-Host "  EXE: $($_.FullName)" -ForegroundColor Green
        Write-Host "       Size: $([math]::Round($_.Length / 1MB, 1)) MB" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "To install, run the .msi or .exe file." -ForegroundColor Cyan
Write-Host ""
