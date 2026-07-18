import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'streamstudio-secret-key-change-in-production'

// Mock users database
const users = new Map<string, any>()

router.post('/register', async (req, res) => {
  try {
    const { username, email, password, displayName } = req.body
    if (users.has(email)) {
      return res.status(400).json({ error: 'Email already registered' })
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = {
      id: `user_${Date.now()}`,
      username,
      email,
      displayName: displayName || username,
      password: hashedPassword,
      plan: 'free',
      rtmpEndpoint: 'rtmp://live.streamstudio.ai/live',
      streamKey: `sk_live_${Math.random().toString(36).substr(2, 32)}`,
      backupStreamKey: `sk_backup_${Math.random().toString(36).substr(2, 32)}`,
      createdAt: new Date().toISOString(),
    }
    users.set(email, user)
    const token = jwt.sign({ userId: user.id, email }, JWT_SECRET, { expiresIn: '7d' })
    const { password: _, ...safeUser } = user
    res.json({ user: safeUser, token })
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = users.get(email)
    if (!user) return res.status(401).json({ error: 'Invalid credentials' })
    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' })
    const token = jwt.sign({ userId: user.id, email }, JWT_SECRET, { expiresIn: '7d' })
    const { password: _, ...safeUser } = user
    res.json({ user: safeUser, token })
  } catch (error) {
    res.status(500).json({ error: 'Login failed' })
  }
})

router.get('/me', (req, res) => {
  const authHeader = req.headers.authorization
  if (!authHeader) return res.status(401).json({ error: 'Not authenticated' })
  try {
    const token = authHeader.replace('Bearer ', '')
    const decoded = jwt.verify(token, JWT_SECRET) as any
    res.json({ userId: decoded.userId, email: decoded.email })
  } catch {
    res.status(401).json({ error: 'Invalid token' })
  }
})

export { router as authRoutes }
