import { Router } from 'express'

const router = Router()

router.get('/overview', (req, res) => {
  res.json({
    viewers: { current: 0, peak: 3400, average: 1200 },
    followers: { total: 12400, gained: 230, period: '30d' },
    revenue: { total: 2340, donations: 1800, subs: 540, period: '30d' },
    streamTime: { total: 126, average: 2.1, period: '30d' },
    chatMessages: { total: 15600, average: 520, period: '30d' },
  })
})

router.get('/viewers', (req, res) => {
  const { period } = req.query
  const days = period === '7d' ? 7 : period === '24h' ? 1 : 30
  const data = Array.from({ length: days }).map((_, i) => ({
    timestamp: new Date(Date.now() - (days - i - 1) * 86400000).toISOString(),
    value: Math.floor(150 + Math.random() * 100),
  }))
  res.json(data)
})

router.get('/revenue', (req, res) => {
  const data = Array.from({ length: 30 }).map((_, i) => ({
    timestamp: new Date(Date.now() - (29 - i) * 86400000).toISOString(),
    value: Math.floor(50 + Math.random() * 100),
  }))
  res.json(data)
})

router.get('/platforms', (req, res) => {
  res.json([
    { name: 'YouTube', viewers: 520, percentage: 42 },
    { name: 'Twitch', viewers: 387, percentage: 31 },
    { name: 'Kick', viewers: 186, percentage: 15 },
    { name: 'Facebook', viewers: 99, percentage: 8 },
    { name: 'Other', viewers: 49, percentage: 4 },
  ])
})

router.get('/geo', (req, res) => {
  res.json([
    { country: 'United States', viewers: 4500, percentage: 35 },
    { country: 'United Kingdom', viewers: 1800, percentage: 14 },
    { country: 'Germany', viewers: 1400, percentage: 11 },
    { country: 'Canada', viewers: 1100, percentage: 9 },
    { country: 'Australia', viewers: 900, percentage: 7 },
  ])
})

router.get('/devices', (req, res) => {
  res.json([
    { type: 'Desktop', percentage: 58 },
    { type: 'Mobile', percentage: 32 },
    { type: 'Tablet', percentage: 10 },
  ])
})

router.get('/insights', (req, res) => {
  res.json([
    { title: 'Optimal Stream Time', insight: 'Your audience is most active between 7-10 PM EST.', impact: 'High' },
    { title: 'Content Recommendation', insight: 'Gaming streams get 2.3x more engagement.', impact: 'Medium' },
    { title: 'Growth Opportunity', insight: 'Mobile viewership increased 34% this month.', impact: 'High' },
  ])
})

export { router as analyticsRoutes }
