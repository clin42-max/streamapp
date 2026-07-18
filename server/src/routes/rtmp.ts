import { Router } from 'express'

const router = Router()

router.get('/config', (req, res) => {
  res.json({
    ingestUrl: 'rtmp://live.streamstudio.ai/live',
    backupIngestUrl: 'rtmp://backup.streamstudio.ai/live',
    hlsUrl: 'https://live.streamstudio.ai/hls',
    flvUrl: 'ws://live.streamstudio.ai/live',
    srtUrl: 'srt://live.streamstudio.ai:1935',
    regions: [
      { id: 'us-east', name: 'US East', url: 'rtmp://us-east.streamstudio.ai/live' },
      { id: 'us-west', name: 'US West', url: 'rtmp://us-west.streamstudio.ai/live' },
      { id: 'eu-west', name: 'EU West', url: 'rtmp://eu-west.streamstudio.ai/live' },
      { id: 'ap-south', name: 'Asia Pacific', url: 'rtmp://ap-south.streamstudio.ai/live' },
    ],
  })
})

router.get('/status', (req, res) => {
  res.json({
    ingest: { status: 'operational', latency: 12, load: 45 },
    transcoder: { status: 'operational', queue: 0 },
    edge: { status: 'operational', nodes: 24 },
    storage: { status: 'operational', used: '2.4GB', total: '50GB' },
  })
})

router.post('/validate', (req, res) => {
  const { streamKey } = req.body
  const valid = streamKey && streamKey.startsWith('sk_')
  res.json({ valid, message: valid ? 'Stream key is valid' : 'Invalid stream key' })
})

export { router as rtmpRoutes }
