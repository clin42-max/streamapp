import { Router } from 'express'

const router = Router()

// Stream status
router.get('/status', (req, res) => {
  res.json({
    isLive: false,
    viewerCount: 0,
    peakViewers: 0,
    bitrate: 0,
    fps: 0,
    resolution: '1920x1080',
    uptime: 0,
    startedAt: null,
  })
})

// Start stream
router.post('/start', (req, res) => {
  const io = req.app.get('io')
  io?.emit('stream-status-changed', { isLive: true, startedAt: new Date().toISOString() })
  res.json({ success: true, message: 'Stream started' })
})

// Stop stream
router.post('/stop', (req, res) => {
  const io = req.app.get('io')
  io?.emit('stream-status-changed', { isLive: false })
  res.json({ success: true, message: 'Stream stopped' })
})

// Stream health
router.get('/health', (req, res) => {
  res.json({
    status: 'offline',
    bitrate: 0,
    fps: 0,
    droppedFrames: 0,
    totalFrames: 0,
    cpuUsage: 0,
    gpuUsage: 0,
    networkLatency: 0,
    keyframeInterval: 2,
  })
})

// Update stream info
router.put('/info', (req, res) => {
  const { title, description, category, thumbnail } = req.body
  res.json({ success: true, stream: { title, description, category, thumbnail } })
})

// Get HLS URL
router.get('/hls', (req, res) => {
  res.json({ url: 'https://live.streamstudio.ai/hls/demo.m3u8' })
})

// Get FLV URL
router.get('/flv', (req, res) => {
  res.json({ url: 'ws://live.streamstudio.ai/live/demo.flv' })
})

// Regenerate stream key
router.post('/regenerate-key', (req, res) => {
  const newKey = `sk_live_${Math.random().toString(36).substr(2, 32)}`
  res.json({ success: true, streamKey: newKey })
})

export { router as streamRoutes }
