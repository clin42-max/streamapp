import { Router } from 'express'

const router = Router()

router.get('/status', (req, res) => {
  res.json({
    connected: false,
    version: null,
    scenes: [],
    currentScene: null,
  })
})

router.post('/connect', (req, res) => {
  const { host, port, password } = req.body
  // In production, this would use OBS WebSocket protocol
  res.json({
    success: true,
    connected: true,
    version: '30.0.0',
    scenes: [
      { name: 'Main Scene', active: true, sources: ['Display Capture', 'Webcam', 'Mic'] },
      { name: 'Starting Soon', active: false, sources: ['Starting Soon Image'] },
      { name: 'Be Right Back', active: false, sources: ['BRB Image'] },
    ],
    currentScene: 'Main Scene',
  })
})

router.post('/disconnect', (req, res) => {
  res.json({ success: true, connected: false })
})

router.get('/scenes', (req, res) => {
  res.json([
    { name: 'Main Scene', active: true, sources: ['Display Capture', 'Webcam', 'Mic'] },
    { name: 'Starting Soon', active: false, sources: ['Starting Soon Image'] },
    { name: 'Be Right Back', active: false, sources: ['BRB Image'] },
  ])
})

router.post('/scenes/switch', (req, res) => {
  const { sceneName } = req.body
  res.json({ success: true, currentScene: sceneName })
})

router.post('/streaming/start', (req, res) => {
  res.json({ success: true, streaming: true })
})

router.post('/streaming/stop', (req, res) => {
  res.json({ success: true, streaming: false })
})

router.post('/recording/start', (req, res) => {
  res.json({ success: true, recording: true })
})

router.post('/recording/stop', (req, res) => {
  res.json({ success: true, recording: false })
})

// Backup/Restore
router.post('/backup', (req, res) => {
  res.json({ success: true, backupId: `bk_${Date.now()}`, size: '2.4 MB' })
})

router.get('/backups', (req, res) => {
  res.json([
    { id: 'bk_1', date: '2024-01-20T14:30:00Z', size: '2.4 MB' },
    { id: 'bk_2', date: '2024-01-19T14:30:00Z', size: '2.3 MB' },
  ])
})

router.post('/restore/:backupId', (req, res) => {
  res.json({ success: true })
})

export { router as obsRoutes }
