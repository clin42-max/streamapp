# StreamStudio AI

**Free, AI-Powered Cloud Streaming Platform**

A complete streaming operating system that combines OBS Studio, Streamlabs, StreamElements, Restream, Canva, and AI into a single web application.

## Features

### Core Streaming
- **RTMP/RTMPS/SRT/WHIP Ingest** — Built-in streaming infrastructure
- **Multi-Streaming** — Stream to YouTube, Twitch, Kick, Facebook, TikTok, and more simultaneously
- **Scene Editor** — Visual scene builder with drag-and-drop sources
- **Browser Sources** — Auto-generated widget URLs for OBS, Streamlabs, XSplit, vMix
- **Overlays & Alerts** — Animated donation alerts, chat overlays, goal bars
- **Stream Health Monitoring** — Real-time bitrate, FPS, dropped frames tracking
- **Cloud DVR** — Automatic stream recording

### Donation System
- **Multi-Gateway** — Stripe, PayPal, Ko-fi, Buy Me a Coffee, Cryptocurrency
- **Animated Alerts** — Customizable donation notifications with TTS
- **Donation Goals** — Progress bars and milestones
- **Goal Tracking** — Real-time fundraising progress

### AI Creator Assistant
- **Layout Generation** — AI-powered stream layout design
- **Title Generation** — Catchy stream titles and descriptions
- **Hashtag Suggestions** — Optimized social media hashtags
- **Chat Moderation** — AI-powered content moderation
- **Growth Insights** — Data-driven growth recommendations

### OBS Integration
- **WebSocket Control** — Remote scene switching, streaming, recording
- **Scene Sync** — Import/export OBS scenes
- **Cloud Backup** — Backup and restore OBS configurations
- **Audio Sync** — Synchronize audio mixer settings

### Analytics Dashboard
- **Viewer Metrics** — Live, peak, and average viewers
- **Revenue Tracking** — Donations, subscriptions, revenue trends
- **Platform Comparison** — Performance across streaming platforms
- **Geographic Data** — Audience location insights
- **AI Insights** — Automated growth recommendations

### Developer Platform
- **REST API** — Full CRUD operations
- **GraphQL API** — Flexible data queries
- **Webhooks** — Real-time event notifications
- **SDKs** — JavaScript, Python, Go, Java, PHP, C#
- **API Playground** — Test endpoints directly

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| UI Components | Radix UI, Lucide Icons, Recharts |
| State Management | Zustand |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL 16 |
| Cache | Redis 7 |
| Real-time | Socket.IO |
| RTMP Server | MediaMTX |
| AI | OpenAI GPT-4 |
| Reverse Proxy | Nginx |
| Containerization | Docker, Docker Compose |
| CI/CD | GitHub Actions (ready) |

## Project Structure

```
streamstudio-ai/
├── client/                     # Frontend React application
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── layout/         # App shell (sidebar, header)
│   │   │   └── ui/             # Base UI primitives
│   │   ├── pages/              # Page components
│   │   │   ├── dashboard.tsx   # Main dashboard
│   │   │   ├── stream.tsx      # Stream control center
│   │   │   ├── scenes.tsx      # Scene editor
│   │   │   ├── browsersources.tsx
│   │   │   ├── overlays.tsx
│   │   │   ├── multistream.tsx # Multi-platform streaming
│   │   │   ├── donations.tsx   # Donation management
│   │   │   ├── chat.tsx        # Unified chat & alerts
│   │   │   ├── ai.tsx          # AI assistant
│   │   │   ├── analytics.tsx   # Analytics dashboard
│   │   │   ├── obs.tsx         # OBS integration
│   │   │   ├── api-dev.tsx     # Developer API
│   │   │   └── settings.tsx    # User settings
│   │   ├── store/              # Zustand state management
│   │   ├── types/              # TypeScript type definitions
│   │   └── lib/                # Utilities
│   ├── tailwind.config.js
│   └── vite.config.ts
├── server/                     # Backend Express API
│   └── src/
│       ├── routes/             # API route handlers
│       ├── db/                 # Database schema
│       └── index.ts            # Server entry point
├── rtmp/                       # RTMP server configuration
│   └── mediamtx.yml            # MediaMTX config
├── docker/                     # Docker configuration
│   ├── nginx.conf
│   └── Dockerfile.*
├── docker-compose.yml
└── .env.example
```

## Getting Started

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 16+ (or use Docker)

### Quick Start (Docker)

```bash
# Clone and start all services
docker compose up -d

# Access the platform
# Frontend: http://localhost
# API: http://localhost:3001
# RTMP: rtmp://localhost:1935
# HLS: http://localhost:8888
```

### Development Setup

```bash
# Install dependencies
cd client && npm install
cd ../server && npm install

# Start development servers
cd .. && npm run dev

# Frontend: http://localhost:3000
# Backend: http://localhost:3001
# RTMP: rtmp://localhost:1935
```

### OBS Configuration

1. Open OBS Studio → Settings → Stream
2. Set Service to "Custom"
3. Server: `rtmp://live.streamstudio.ai/live`
4. Stream Key: (from your dashboard)
5. Enable "Use authentication" if RTMPS

## Free Platform Philosophy

All core streaming features are free:
- Unlimited live streaming
- Unlimited scenes, overlays, and browser sources
- Unlimited streaming hours
- Unlimited RTMP endpoints and custom destinations
- No watermarks or forced branding
- No paywall for professional tools

## RTMP Infrastructure

Each user receives:
- Personal RTMP URL: `rtmp://live.streamstudio.ai/live`
- Unique Stream Key (regeneratable)
- Backup Stream Key
- Regional ingest selection
- Automatic transcoding
- Adaptive bitrate generation

## API Reference

```
Base URL: https://api.streamstudio.ai/v1

Authentication: Bearer token in Authorization header

Endpoints:
  GET  /stream/status     - Stream status
  POST /stream/start      - Start streaming
  POST /stream/stop       - Stop streaming
  GET  /scenes            - List scenes
  POST /scenes            - Create scene
  GET  /donations         - List donations
  GET  /analytics/overview - Analytics data
  POST /ai/chat           - AI assistant chat
  ...
```

## License

MIT License — Free for personal and commercial use.
