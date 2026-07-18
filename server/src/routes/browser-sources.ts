import { Router } from 'express'

const router = Router()

const browserSources = new Map<string, any[]>()

router.get('/', (req, res) => { res.json(browserSources.get('default') || []) })
router.post('/', (req, res) => {
  const source = { id: `bs_${Date.now()}`, ...req.body }
  res.json(source)
})
router.put('/:id', (req, res) => { res.json({ id: req.params.id, ...req.body }) })
router.delete('/:id', (req, res) => { res.json({ success: true }) })

// Browser source widget endpoints (these return HTML for OBS browser sources)
router.get('/alerts/:userId', (req, res) => {
  res.send(getAlertHTML())
})

router.get('/chat/:userId', (req, res) => {
  res.send(getChatHTML())
})

router.get('/ticker/:userId', (req, res) => {
  res.send(getTickerHTML())
})

router.get('/goal/:userId', (req, res) => {
  res.send(getGoalHTML())
})

router.get('/events/:userId', (req, res) => {
  res.send(getEventsHTML())
})

router.get('/countdown/:userId', (req, res) => {
  res.send(getCountdownHTML())
})

router.get('/lowerthird/:userId', (req, res) => {
  res.send(getLowerThirdHTML())
})

router.get('/label/:userId', (req, res) => {
  res.send(getLabelHTML())
})

router.get('/sponsor/:userId', (req, res) => {
  res.send(getSponsorHTML())
})

function getAlertHTML(): string {
  return `<!DOCTYPE html>
<html><head><style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { background: transparent; font-family: 'Segoe UI', sans-serif; overflow: hidden; }
.alert { position: fixed; top: 20px; right: 20px; background: rgba(0,0,0,0.9); border-radius: 16px; padding: 20px 30px; border: 2px solid #8B5CF6; transform: translateX(400px); animation: slideIn 0.5s forwards; min-width: 300px; }
.alert-title { font-size: 14px; color: #8B5CF6; font-weight: bold; margin-bottom: 4px; }
.alert-message { font-size: 18px; color: white; font-weight: bold; }
@keyframes slideIn { to { transform: translateX(0); } }
@keyframes slideOut { to { transform: translateX(400px); } }
</style></head><body>
<div class="alert" id="alert">
  <div class="alert-title" id="alertTitle">New Follower!</div>
  <div class="alert-message" id="alertMessage">Welcome to the community!</div>
</div>
<script>
setTimeout(() => { document.getElementById('alert').style.animation = 'slideOut 0.5s forwards'; }, 4000);
setTimeout(() => { document.body.innerHTML = ''; }, 5000);
</script>
</body></html>`
}

function getChatHTML(): string {
  return `<!DOCTYPE html>
<html><head><style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { background: transparent; font-family: 'Segoe UI', sans-serif; }
.chat { padding: 10px; max-height: 100vh; overflow-y: auto; }
.message { padding: 4px 8px; margin: 2px 0; border-radius: 4px; background: rgba(0,0,0,0.5); }
.username { font-weight: bold; font-size: 12px; }
.text { color: white; font-size: 13px; }
</style></head><body>
<div class="chat" id="chat">
  <div class="message"><span class="username" style="color:#8B5CF6">User1:</span> <span class="text">Hello!</span></div>
</div>
</body></html>`
}

function getTickerHTML(): string {
  return `<!DOCTYPE html>
<html><head><style>
* { margin: 0; padding: 0; }
body { background: transparent; font-family: 'Segoe UI', sans-serif; overflow: hidden; }
.ticker { background: rgba(0,0,0,0.7); color: white; padding: 8px 16px; font-size: 13px; }
</style></head><body>
<div class="ticker">Latest Donation: SuperFan99 - $50.00</div>
</body></html>`
}

function getGoalHTML(): string {
  return `<!DOCTYPE html>
<html><head><style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { background: transparent; font-family: 'Segoe UI', sans-serif; }
.goal { background: rgba(0,0,0,0.8); border-radius: 8px; padding: 12px 16px; }
.goal-title { color: white; font-size: 12px; font-weight: bold; margin-bottom: 4px; }
.goal-bar { height: 8px; background: #333; border-radius: 4px; overflow: hidden; }
.goal-fill { height: 100%; background: linear-gradient(90deg, #8B5CF6, #06B6D4); border-radius: 4px; width: 65%; }
.goal-text { color: #999; font-size: 11px; margin-top: 4px; text-align: right; }
</style></head><body>
<div class="goal">
  <div class="goal-title">Follower Goal</div>
  <div class="goal-bar"><div class="goal-fill"></div></div>
  <div class="goal-text">650 / 1000</div>
</div>
</body></html>`
}

function getEventsHTML(): string {
  return getChatHTML()
}
function getCountdownHTML(): string {
  return `<!DOCTYPE html>
<html><head><style>
* { margin: 0; padding: 0; }
body { background: transparent; font-family: 'Segoe UI', sans-serif; }
.countdown { background: rgba(0,0,0,0.8); border-radius: 12px; padding: 20px; text-align: center; }
.countdown-time { color: white; font-size: 48px; font-weight: bold; }
.countdown-label { color: #8B5CF6; font-size: 14px; margin-top: 4px; }
</style></head><body>
<div class="countdown">
  <div class="countdown-time" id="timer">05:00</div>
  <div class="countdown-label">Starting Soon</div>
</div>
<script>
let t = 300;
setInterval(() => { t = Math.max(0, t-1); const m = Math.floor(t/60); const s = t%60;
document.getElementById('timer').textContent = m+':'+s.toString().padStart(2,'0'); }, 1000);
</script>
</body></html>`
}
function getLowerThirdHTML(): string {
  return `<!DOCTYPE html>
<html><head><style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { background: transparent; font-family: 'Segoe UI', sans-serif; }
.lower-third { position: fixed; bottom: 80px; left: 20px; }
.lt-name { background: #8B5CF6; color: white; padding: 8px 20px; font-size: 18px; font-weight: bold; }
.lt-title { background: rgba(0,0,0,0.8); color: #ccc; padding: 4px 20px; font-size: 12px; }
</style></head><body>
<div class="lower-third">
  <div class="lt-name">StreamCreator</div>
  <div class="lt-title">Live Streamer & Content Creator</div>
</div>
</body></html>`
}
function getLabelHTML(): string {
  return `<!DOCTYPE html>
<html><head><style>
* { margin: 0; padding: 0; }
body { background: transparent; font-family: 'Segoe UI', sans-serif; }
.label { background: rgba(0,0,0,0.7); color: white; padding: 6px 12px; font-size: 12px; border-radius: 4px; }
</style></head><body>
<div class="label">Latest Follower: User42</div>
</body></html>`
}
function getSponsorHTML(): string {
  return `<!DOCTYPE html>
<html><head><style>
* { margin: 0; padding: 0; }
body { background: transparent; font-family: 'Segoe UI', sans-serif; }
.sponsor { background: linear-gradient(90deg, rgba(139,92,246,0.8), rgba(6,182,212,0.8)); padding: 16px; text-align: center; color: white; font-size: 14px; }
</style></head><body>
<div class="sponsor">Sponsored by StreamStudio AI - Free Cloud Streaming Platform</div>
</body></html>`
}

export { router as browserSourceRoutes }
