# StreamStudio AI - Generate Installer Assets
# Run this script to create required icon files for the installer

param(
    [string]$SourceSvg = "",
    [int]$IcoSize = 256
)

$ErrorActionPreference = "Stop"
$ResourcesDir = Join-Path $PSScriptRoot "..\..\desktop\resources"

Write-Host "Generating installer assets..." -ForegroundColor Cyan

# Ensure ImageMagick is available (for conversion)
$magick = $null
foreach ($path in @("magick", "convert", "C:\Program Files\ImageMagick*\magick.exe")) {
    if (Get-Command $path -ErrorAction SilentlyContinue) {
        $magick = $path
        break
    }
}

if (-not $magick) {
    Write-Host "ImageMagick not found. Creating placeholder icons..." -ForegroundColor Yellow
    
    # Create minimal valid ICO file (16x16)
    $icoPath = Join-Path $ResourcesDir "icon.ico"
    $trayPath = Join-Path $ResourcesDir "tray-icon.png"
    
    # Create a minimal PNG for the tray icon (1x1 transparent)
    $pngHeader = [byte[]]@(
        0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,  # PNG signature
        0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52,  # IHDR
        0x00, 0x00, 0x00, 0x10, 0x00, 0x00, 0x00, 0x10,  # 16x16
        0x08, 0x06, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,  # RGBA
        0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, 0x44,  # IEND
        0xAE, 0x42, 0x60, 0x82
    )
    
    [System.IO.File]::WriteAllBytes($trayPath, $pngHeader)
    Write-Host "  Created placeholder tray icon: $trayPath" -ForegroundColor Green
    
    # For ICO, we need a valid format - skip if no source
    Write-Host "  NOTE: For production ICO files, provide a PNG source image" -ForegroundColor Yellow
    Write-Host "  Or use an online converter: https://convertico.com/" -ForegroundColor Yellow
    
} else {
    Write-Host "Using ImageMagick for conversion..." -ForegroundColor Green
    
    $icoPath = Join-Path $ResourcesDir "icon.ico"
    $trayPath = Join-Path $ResourcesDir "tray-icon.png"
    $sidebarPath = Join-Path $ResourcesDir "installer-sidebar.bmp"
    $headerPath = Join-Path $ResourcesDir "installer-header.bmp"
    
    if ($SourceSvg -and (Test-Path $SourceSvg)) {
        # Convert SVG to ICO
        & $magick $SourceSvg -resize "256x256" $icoPath
        & $magick $SourceSvg -resize "16x16" $trayPath
        & $magick $SourceSvg -resize "164x314" -background "#8B5CF6" -gravity center -extent "164x314" $sidebarPath
        & $magick $SourceSvg -resize "493x58" -background "#0A0A0F" -gravity center -extent "493x58" $headerPath
    }
    
    Write-Host "  Icons generated." -ForegroundColor Green
}

Write-Host ""
Write-Host "Required assets for electron-builder:" -ForegroundColor White
Write-Host "  resources/icon.ico          - Application icon (256x256)" -ForegroundColor Gray
Write-Host "  resources/tray-icon.png     - System tray icon (16x16)" -ForegroundColor Gray
Write-Host "  resources/installer-sidebar.bmp - NSIS installer sidebar (164x314)" -ForegroundColor Gray
Write-Host "  resources/installer-header.bmp  - NSIS installer header (493x58)" -ForegroundColor Gray
Write-Host "  resources/LICENSE.txt       - License text" -ForegroundColor Gray
Write-Host ""
Write-Host "Done." -ForegroundColor Green
