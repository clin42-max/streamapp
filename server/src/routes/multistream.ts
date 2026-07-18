import { Router } from 'express'

const router = Router()

const destinations = new Map<string, any[]>()

router.get('/', (req, res) => { res.json(destinations.get('default') || []) })
router.post('/', (req, res) => {
  const dest = { id: `dest_${Date.now()}`, status: 'disconnected', enabled: true, isHealthy: true, bitrate: 0, ...req.body }
  res.json(dest)
})
router.put('/:id', (req, res) => { res.json({ id: req.params.id, ...req.body }) })
router.delete('/:id', (req, res) => { res.json({ success: true }) })
router.post('/:id/toggle', (req, res) => { res.json({ success: true }) })
router.get('/:id/health', (req, res) => {
  res.json({ status: 'disconnected', bitrate: 0, latency: 0 })
})

// Supported platforms
router.get('/platforms', (req, res) => {
  res.json([
    { id: 'youtube', name: 'YouTube Live', rtmpUrl: 'rtmp://a.rtmp.youtube.com/live2' },
    { id: 'twitch', name: 'Twitch', rtmpUrl: 'rtmp://live.twitch.tv/app' },
    { id: 'kick', name: 'Kick', rtmpUrl: 'rtmp://fa72cd0d617b.contribute.live-video.net/app' },
    { id: 'facebook', name: 'Facebook Live', rtmpUrl: 'rtmps://live-api-s.facebook.com:443/rtmp' },
    { id: 'tiktok', name: 'TikTok Live', rtmpUrl: 'rtmp://push.tiktok.com/live' },
    { id: 'linkedin', name: 'LinkedIn Live', rtmpUrl: 'rtmp://live.linkedin.com/ingest' },
    { id: 'x', name: 'X Live', rtmpUrl: 'rtmp://x.com/ingest' },
    { id: 'custom', name: 'Custom RTMP', rtmpUrl: '' },
  ])
})

export { router as multistreamRoutes }
