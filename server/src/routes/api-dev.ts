import { Router } from 'express'

const router = Router()

const apiKeys = [
  { id: 'key_1', name: 'Production App', key: 'sk_live_abc123...xyz', permissions: ['read', 'write'], createdAt: '2024-01-15', lastUsedAt: '2024-01-20' },
]

router.get('/keys', (req, res) => { res.json(apiKeys) })
router.post('/keys', (req, res) => {
  const key = { id: `key_${Date.now()}`, key: `sk_live_${Math.random().toString(36).substr(2, 32)}`, createdAt: new Date().toISOString(), ...req.body }
  apiKeys.push(key)
  res.json(key)
})
router.delete('/keys/:id', (req, res) => {
  const idx = apiKeys.findIndex((k) => k.id === req.params.id)
  if (idx >= 0) apiKeys.splice(idx, 1)
  res.json({ success: true })
})

const webhooks = [
  { id: 'wh_1', url: 'https://your-app.com/webhooks', events: ['stream.started', 'donation.received'], active: true, createdAt: '2024-01-15', lastTriggeredAt: '2024-01-20' },
]

router.get('/webhooks', (req, res) => { res.json(webhooks) })
router.post('/webhooks', (req, res) => {
  const wh = { id: `wh_${Date.now()}`, active: true, createdAt: new Date().toISOString(), ...req.body }
  webhooks.push(wh)
  res.json(wh)
})
router.delete('/webhooks/:id', (req, res) => {
  const idx = webhooks.findIndex((w) => w.id === req.params.id)
  if (idx >= 0) webhooks.splice(idx, 1)
  res.json({ success: true })
})

router.get('/docs', (req, res) => {
  res.json({ version: '1.0', baseUrl: 'https://api.streamstudio.ai/v1' })
})

export { router as apiDevRoutes }
