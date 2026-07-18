import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => { res.json([]) })
router.post('/', (req, res) => {
  const webhook = { id: `wh_${Date.now()}`, active: true, ...req.body }
  res.json(webhook)
})
router.put('/:id', (req, res) => { res.json({ id: req.params.id, ...req.body }) })
router.delete('/:id', (req, res) => { res.json({ success: true }) })
router.post('/:id/test', (req, res) => { res.json({ success: true, message: 'Test webhook sent' }) })

export { router as webhookRoutes }
