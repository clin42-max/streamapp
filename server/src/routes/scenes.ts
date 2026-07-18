import { Router } from 'express'

const router = Router()

const scenes = new Map<string, any[]>()

router.get('/', (req, res) => {
  res.json(scenes.get('default') || [])
})

router.post('/', (req, res) => {
  const scene = { id: `scene_${Date.now()}`, ...req.body }
  res.json(scene)
})

router.put('/:id', (req, res) => {
  res.json({ id: req.params.id, ...req.body })
})

router.delete('/:id', (req, res) => {
  res.json({ success: true })
})

router.post('/:id/activate', (req, res) => {
  res.json({ success: true, sceneId: req.params.id })
})

export { router as sceneRoutes }
