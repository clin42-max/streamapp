import { Router } from 'express'

const router = Router()

const donations: any[] = [
  { id: 'don_1', donorName: 'SuperFan99', amount: 50, currency: 'USD', message: 'Love the content!', platform: 'stripe', createdAt: new Date(Date.now() - 300000).toISOString(), read: false, alertPlayed: true },
  { id: 'don_2', donorName: 'StreamSupporter', amount: 25, currency: 'USD', message: '', platform: 'paypal', createdAt: new Date(Date.now() - 600000).toISOString(), read: true, alertPlayed: true },
]

router.get('/', (req, res) => { res.json(donations) })
router.post('/', (req, res) => {
  const donation = { id: `don_${Date.now()}`, ...req.body, createdAt: new Date().toISOString(), read: false, alertPlayed: false }
  const io = req.app.get('io')
  io?.emit('new-donation', donation)
  res.json(donation)
})
router.put('/:id/read', (req, res) => { res.json({ success: true }) })
router.delete('/:id', (req, res) => { res.json({ success: true }) })

// Goals
const goals: any[] = []
router.get('/goals', (req, res) => { res.json(goals) })
router.post('/goals', (req, res) => {
  const goal = { id: `dg_${Date.now()}`, current: 0, active: true, ...req.body }
  goals.push(goal)
  res.json(goal)
})
router.put('/goals/:id', (req, res) => { res.json({ id: req.params.id, ...req.body }) })
router.delete('/goals/:id', (req, res) => {
  const idx = goals.findIndex((g) => g.id === req.params.id)
  if (idx >= 0) goals.splice(idx, 1)
  res.json({ success: true })
})

// Payment gateway config
router.get('/gateways', (req, res) => {
  res.json([
    { id: 'stripe', name: 'Stripe', enabled: true },
    { id: 'paypal', name: 'PayPal', enabled: true },
    { id: 'ko-fi', name: 'Ko-fi', enabled: true },
    { id: 'crypto', name: 'Cryptocurrency', enabled: true },
  ])
})

// Donation page
router.get('/page/:username', (req, res) => {
  res.json({
    username: req.params.username,
    displayName: req.params.username,
    goals: goals.filter((g) => g.active),
    gateways: ['stripe', 'paypal', 'ko-fi'],
  })
})

export { router as donationRoutes }
