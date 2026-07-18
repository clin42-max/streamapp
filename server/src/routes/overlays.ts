import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => { res.json([]) })
router.post('/', (req, res) => { res.json({ id: `ov_${Date.now()}`, ...req.body }) })
router.put('/:id', (req, res) => { res.json({ id: req.params.id, ...req.body }) })
router.delete('/:id', (req, res) => { res.json({ success: true }) })
router.post('/:id/toggle', (req, res) => { res.json({ success: true }) })

export { router as overlayRoutes }
