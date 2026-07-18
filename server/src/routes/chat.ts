import { Router } from 'express'

const router = Router()

const messages: any[] = []

router.get('/', (req, res) => {
  const { platform } = req.query
  const filtered = platform && platform !== 'all'
    ? messages.filter((m) => m.platform === platform)
    : messages
  res.json(filtered.slice(-100))
})

router.post('/', (req, res) => {
  const message = {
    id: `msg_${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString(),
  }
  messages.push(message)
  const io = req.app.get('io')
  io?.emit('new-chat-message', message)
  res.json(message)
})

router.delete('/', (req, res) => {
  messages.length = 0
  res.json({ success: true })
})

// Moderation
router.post('/moderate', (req, res) => {
  const { messageId, action } = req.body
  res.json({ success: true, messageId, action })
})

// Bad words filter
router.post('/filter', (req, res) => {
  const { message } = req.body
  const blockedWords = ['spam', 'scam']
  const isBlocked = blockedWords.some((w) => message.toLowerCase().includes(w))
  res.json({ blocked: isBlocked })
})

export { router as chatRoutes }
