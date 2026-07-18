import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.json({
    displayName: 'StreamCreator',
    username: 'streamcreator',
    email: 'creator@streamstudio.ai',
    plan: 'free',
    rtmpEndpoint: 'rtmp://live.streamstudio.ai/live',
    streamKey: 'sk_live_abc123def456ghi789jkl012mno',
    backupStreamKey: 'sk_backup_xyz789uvw456rst012opq',
  })
})

router.put('/', (req, res) => {
  res.json({ success: true, ...req.body })
})

router.put('/password', (req, res) => {
  res.json({ success: true })
})

router.post('/2fa/enable', (req, res) => {
  res.json({ success: true, secret: 'JBSWY3DPEHPK3PXP' })
})

router.post('/2fa/disable', (req, res) => {
  res.json({ success: true })
})

// Stream settings
router.get('/stream', (req, res) => {
  res.json({
    defaultTitle: 'Welcome to StreamStudio AI!',
    defaultCategory: 'Just Chatting',
    defaultResolution: '1920x1080',
    defaultFPS: 60,
    autoRecord: true,
    chatEnabled: true,
    lowLatency: false,
  })
})

router.put('/stream', (req, res) => {
  res.json({ success: true, ...req.body })
})

// Notification preferences
router.get('/notifications', (req, res) => {
  res.json({
    newFollower: true,
    newSubscriber: true,
    newDonation: true,
    raidReceived: true,
    streamHealthAlert: true,
    chatMilestone: false,
    emailNotifications: false,
  })
})

export { router as settingsRoutes }
