import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import { createServer } from 'http'
import { Server as SocketIOServer } from 'socket.io'
import { authRoutes } from './routes/auth.js'
import { streamRoutes } from './routes/stream.js'
import { sceneRoutes } from './routes/scenes.js'
import { overlayRoutes } from './routes/overlays.js'
import { donationRoutes } from './routes/donations.js'
import { chatRoutes } from './routes/chat.js'
import { multistreamRoutes } from './routes/multistream.js'
import { analyticsRoutes } from './routes/analytics.js'
import { aiRoutes } from './routes/ai.js'
import { browserSourceRoutes } from './routes/browser-sources.js'
import { settingsRoutes } from './routes/settings.js'
import { apiDevRoutes } from './routes/api-dev.js'
import { rtmpRoutes } from './routes/rtmp.js'
import { webhookRoutes } from './routes/webhooks.js'
import { obsRoutes } from './routes/obs.js'

const app = express()
const server = createServer(app)
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
})

const PORT = process.env.PORT || 3001

// Middleware
app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }))
app.use(morgan('dev'))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

// Make io accessible to routes
app.set('io', io)

// Health check
app.get('/api/health', (_, res) => {
  res.json({ status: 'ok', version: '1.0.0', timestamp: new Date().toISOString() })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/stream', streamRoutes)
app.use('/api/scenes', sceneRoutes)
app.use('/api/overlays', overlayRoutes)
app.use('/api/donations', donationRoutes)
app.use('/api/chat', chatRoutes)
app.use('/api/multistream', multistreamRoutes)
app.use('/api/analytics', analyticsRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/browser-sources', browserSourceRoutes)
app.use('/api/settings', settingsRoutes)
app.use('/api/developer', apiDevRoutes)
app.use('/api/rtmp', rtmpRoutes)
app.use('/api/webhooks', webhookRoutes)
app.use('/api/obs', obsRoutes)

// Socket.IO
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`)

  socket.on('join-stream', (streamId: string) => {
    socket.join(`stream:${streamId}`)
  })

  socket.on('leave-stream', (streamId: string) => {
    socket.leave(`stream:${streamId}`)
  })

  socket.on('chat-message', (data: { streamId: string; message: string; username: string }) => {
    io.to(`stream:${data.streamId}`).emit('new-chat-message', {
      id: Date.now().toString(),
      ...data,
      timestamp: new Date().toISOString(),
    })
  })

  socket.on('scene-change', (data: { streamId: string; sceneId: string }) => {
    io.to(`stream:${data.streamId}`).emit('scene-changed', data)
  })

  socket.on('stream-status', (data: { streamId: string; isLive: boolean }) => {
    io.to(`stream:${data.streamId}`).emit('stream-status-changed', data)
  })

  socket.on('viewer-count', (data: { streamId: string; count: number }) => {
    io.to(`stream:${data.streamId}`).emit('viewer-count-updated', data)
  })

  socket.on('alert', (data: { streamId: string; type: string; message: string }) => {
    io.to(`stream:${data.streamId}`).emit('new-alert', {
      id: Date.now().toString(),
      ...data,
      timestamp: new Date().toISOString(),
    })
  })

  socket.on('donation', (data: { streamId: string; amount: number; donor: string }) => {
    io.to(`stream:${data.streamId}`).emit('new-donation', {
      id: Date.now().toString(),
      ...data,
      timestamp: new Date().toISOString(),
    })
  })

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`)
  })
})

// Error handling
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

server.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════════════╗
  ║        StreamStudio AI Server                ║
  ║        Running on port ${PORT}                 ║
  ║        http://localhost:${PORT}                ║
  ╚══════════════════════════════════════════════╝
  `)
})

export { app, server, io }
