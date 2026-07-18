# StreamStudio AI — Desktop MSI Installer Build Guide

## Quick Start

### Option 1: Double-click build script
```
build-msi.bat
```

### Option 2: PowerShell
```powershell
.\electron\scripts\build-windows.ps1 -Version "1.0.0"
```

### Option 3: Manual steps
```bash
# 1. Install all dependencies
cd client && npm install
cd ../desktop && npm install

# 2. Build the React client
cd ../client && npm run build

# 3. Compile TypeScript
cd ../desktop && npx tsc

# 4. Build MSI installer
npx electron-builder --win msi --x64
```

## Output

After building, find installers in `desktop/release/`:
- `StreamStudio AI-1.0.0-win-x64-installer.msi` — Enterprise MSI installer
- `StreamStudio AI-1.0.0-win-x64.exe` — NSIS installer (with wizard)

## What's Included in the Installer

| Component | Description |
|-----------|-------------|
| Electron App | Desktop wrapper with native OS integration |
| React Frontend | Full web UI (built from `/client`) |
| Express Backend | Local API server (port 3001) |
| MediaMTX RTMP Server | Local RTMP ingest (port 1935) |
| SQLite Database | Local data storage (auto-created) |
| Browser Source Widgets | HTML overlays for OBS |

## System Requirements

- Windows 10/11 (64-bit)
- 4 GB RAM minimum
- 500 MB disk space
- Port 1935 (RTMP) — opened in firewall during install
- Port 3001 (API) — localhost only
- Port 8888 (HLS) — localhost only

## Customization

### Change version
Edit `desktop/package.json` → `version` field, or pass to build script:
```powershell
.\electron\scripts\build-windows.ps1 -Version "2.0.0"
```

### Custom icons
Replace `desktop/resources/icon.ico` with your icon (256x256 recommended).
Generate from PNG: https://convertico.com/

### RTMP server
MediaMTX config: `desktop/resources/mediamtx.yml`
Binary: `rtmp/bin/windows/mediamtx.exe` (downloaded during build)

## Installer Features

### MSI Installer
- Per-user or per-machine installation
- Custom install directory
- Firewall rules created automatically
- File associations (.ssprofile)
- Add/Remove Programs entry
- Silent install: `msiexec /i "StreamStudio AI.msi" /qn`

### NSIS Installer
- Welcome page with license
- Custom install directory
- Desktop & Start Menu shortcuts
- Kill running app before install/uninstall
- Data preservation option on uninstall
- Silent install: `"StreamStudio AI.exe" /S`

## Architecture

```
Desktop App (Electron)
├── Main Process (main.ts)
│   ├── Express API Server (port 3001)
│   │   ├── SQLite Database
│   │   ├── Socket.IO
│   │   └── All REST endpoints
│   ├── MediaMTX RTMP Server (port 1935)
│   │   ├── RTMP Ingest
│   │   ├── HLS Output
│   │   └── Recording
│   └── Native OS Integration
│       ├── System Tray
│       ├── Notifications
│       ├── File Dialogs
│       └── IPC Bridge
├── Renderer Process
│   └── React Frontend (from /client)
└── Preload Script
    └── Context Bridge (electronAPI)
```

## Troubleshooting

### Build fails with "electron-builder not found"
```bash
npm install -g electron-builder
```

### RTMP port already in use
Kill any process using port 1935:
```bash
netstat -ano | findstr :1935
taskkill /PID <pid> /F
```

### MSI install fails
Run as Administrator, or try the NSIS installer instead.
