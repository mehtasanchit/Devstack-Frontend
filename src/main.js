import './style.css'

/* ================================================================
   SERVICES DATA — All 12 devstackbackend services
   ================================================================ */

const SERVICES = [
  {
    id: 'server',
    icon: '🚀',
    name: 'Server Setup',
    color: '#6366f1',
    badge: 'Foundation',
    tagline: 'One function to launch your server',
    description: 'Initializes Express app with CORS, JSON parsing, and MongoDB connection. Abstracts all boilerplate infrastructure so you focus entirely on building your application logic — not plumbing.',
    features: ['Express initialization', 'CORS auto-configured', 'MongoDB auto-connect', 'JSON body parsing', 'Returns app & server instances'],
    code: `import { startServer } from "devstackbackend";

const { app } = await startServer({
  mongoUri: process.env.MONGO_URI, // Required
  port: Number(process.env.PORT) || 3000 // Optional
});

// app is your Express instance — add routes here!`,
    endpoints: []
  },
  {
    id: 'auth',
    icon: '🔐',
    name: 'Authentication',
    color: '#8b5cf6',
    badge: 'Security',
    tagline: 'JWT-powered auth in two lines',
    description: 'Secure user signup and signin with JWT token generation. Passwords are hashed with bcrypt, tokens expire in 1 day. Includes email uniqueness validation with Zod schemas out of the box.',
    features: ['Zod input validation', 'Bcrypt password hashing', 'JWT tokens (1-day expiry)', 'Email uniqueness check', 'Clean error responses'],
    code: `import { startSignup, startSignin } from "devstackbackend";

// Registers POST /signup and POST /signin
startSignup(app, process.env.JWT_SECRET);
startSignin(app, process.env.JWT_SECRET);`,
    endpoints: [
      { method: 'POST', path: '/signup', body: '{ name, email, password }', response: '{ token, user: { id, name, email } }' },
      { method: 'POST', path: '/signin', body: '{ email, password }',       response: '{ token, user: { id, name, email } }' }
    ]
  },
  {
    id: 'profile',
    icon: '👤',
    name: 'Profile Service',
    color: '#22d3ee',
    badge: 'User Management',
    tagline: 'Self-service profile management',
    description: 'JWT-protected endpoints for viewing and updating user profiles. Users can update their display name and password — new passwords are automatically re-hashed before storage.',
    features: ['JWT auth middleware', 'Secure password re-hashing', 'Profile data retrieval', 'Scoped to auth user only'],
    code: `import { ProfileService } from "devstackbackend";

// Registers GET /me and PUT /me
ProfileService(app, { jwtSecret: process.env.JWT_SECRET });`,
    endpoints: [
      { method: 'GET', path: '/me', body: 'Authorization: Bearer <token>', response: '{ id, name, email }' },
      { method: 'PUT', path: '/me', body: '{ name?, password? }',          response: '{ id, name, email }' }
    ]
  },
  {
    id: 'otp',
    icon: '📧',
    name: 'Email OTP',
    color: '#f59e0b',
    badge: 'Verification',
    tagline: '2FA & email verification made easy',
    description: 'Send and verify one-time passwords via email. Includes rate limiting, configurable expiry, automatic cleanup of expired OTPs, beautiful HTML email templates, and a full programmatic API.',
    features: ['4-10 digit OTP length', 'Resend cooldown', 'Auto cleanup on expiry', 'HTML email templates', 'Programmatic sendOTP/verifyOTP'],
    code: `import { EmailOtpService } from "devstackbackend";

const otp = EmailOtpService(app, {
  emailUser: process.env.EMAIL_USER,
  emailPass: process.env.EMAIL_PASS,
  otpExpiry: 5,       // minutes
  resendCooldown: 60, // seconds
});

// Programmatic usage
await otp.sendOTP("user@example.com");
const valid = otp.verifyOTP("user@example.com", "123456");`,
    endpoints: [
      { method: 'POST', path: '/send-otp',   body: '{ email }',        response: '{ success, message, expiresIn }' },
      { method: 'POST', path: '/verify-otp', body: '{ email, otp }',   response: '{ verified, message }' }
    ]
  },
  {
    id: 'email',
    icon: '✉️',
    name: 'Email Service',
    color: '#ec4899',
    badge: 'Communication',
    tagline: 'Transactional, bulk & template emails',
    description: 'Full-featured email service supporting single, bulk, and template emails with HTML content, file attachments, CC/BCC, and {{variable}} template substitution — all through simple REST endpoints.',
    features: ['Single & bulk sending', 'HTML + plain text', 'File attachments', '{{variable}} template syntax', 'CC and BCC support'],
    code: `import { EmailService } from "devstackbackend";

EmailService(app, {
  emailUser: process.env.EMAIL_USER,
  emailPass: process.env.EMAIL_PASS,
  service:  "gmail",
  fromName: "My App",
});

// Template email with variable substitution:
// POST /api/email/send-template
// { to, subject,
//   template: "<h1>Hello {{name}}!</h1>",
//   variables: { name: "Sanchit" } }`,
    endpoints: [
      { method: 'POST', path: '/api/email/send',          body: '{ to, subject, text?, html? }',               response: '{ success, messageId }' },
      { method: 'POST', path: '/api/email/send-bulk',     body: '{ emails[], subject, text? }',                 response: '{ success, total, failed }' },
      { method: 'POST', path: '/api/email/send-template', body: '{ to, subject, template, variables }',         response: '{ success, messageId }' }
    ]
  },
  {
    id: 'upload',
    icon: '📁',
    name: 'File Upload',
    color: '#10b981',
    badge: 'Storage',
    tagline: 'Secure file handling with validation',
    description: 'Handle single and multiple file uploads with configurable size limits, MIME type filtering, extension whitelisting, and unique filename generation. Includes a built-in file serving endpoint.',
    features: ['Auto directory creation', 'File size limits', 'MIME type filtering', 'Extension filtering', 'Unique filename generation', 'Built-in file serving'],
    code: `import { FileUploadService } from "devstackbackend";

const upload = FileUploadService(app, {
  uploadDir: "./uploads",
  maxFileSize: 5 * 1024 * 1024,           // 5 MB
  allowedExtensions: [".jpg",".png",".pdf"],
});

// Custom route with upload middleware
app.post("/avatar",
  upload.getUploadMiddleware("avatar", 1),
  (req, res) => res.json({ file: req.file })
);`,
    endpoints: [
      { method: 'POST', path: '/api/upload',          body: 'multipart/form-data  field: file',         response: '{ success, file: { filename, url, size } }' },
      { method: 'POST', path: '/api/upload/multiple', body: 'multipart/form-data  field: files (≤10)', response: '{ success, count, files[] }' },
      { method: 'GET',  path: '/uploads/:filename',   body: '—',                                        response: 'File binary stream' }
    ]
  },
  {
    id: 'ratelimit',
    icon: '🚦',
    name: 'Rate Limiting',
    color: '#f97316',
    badge: 'Security',
    tagline: 'Stop API abuse before it happens',
    description: 'Configurable IP-based or custom key rate limiting. Prevents API abuse with automatic cleanup, standard rate limit response headers, and per-route limiter support for sensitive endpoints.',
    features: ['IP-based or custom key', 'Configurable windows', 'Automatic cleanup', 'X-RateLimit-* headers', 'Skip conditions', 'Per-route limiters'],
    code: `import { RateLimitService } from "devstackbackend";

const limiter = RateLimitService(app, {
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 100,          // per IP per window
});

// Stricter limit for sensitive routes
app.post("/api/login",
  limiter.createLimiter(60_000, 5), // 5/min
  loginHandler
);`,
    endpoints: [
      { method: 'GET', path: '/api/rate-limit/status', body: '—', response: '{ remaining, limit, resetTime }' }
    ]
  },
  {
    id: 'cache',
    icon: '💾',
    name: 'Cache Service',
    color: '#a78bfa',
    badge: 'Performance',
    tagline: 'TTL caching with LRU eviction',
    description: 'In-memory caching with Time-To-Live and Least-Recently-Used eviction. Add a single middleware call to cache expensive route responses, or control the cache programmatically.',
    features: ['TTL (Time-To-Live) support', 'LRU eviction policy', 'Auto cleanup of expired entries', 'Route caching middleware', 'Manual get/set/delete API'],
    code: `import { CacheService } from "devstackbackend";

const cache = CacheService(app, {
  defaultTTL: 3_600_000, // 1 hour
  maxSize: 1000,         // max entries
});

// Cache an expensive route for 5 minutes
app.get("/api/products",
  cache.middleware(300_000),
  async (req, res) => {
    const data = await db.find({}); // only on miss
    res.json(data);                 // auto-cached
  }
);

// Manual control
cache.set("key", { data: "value" }, 60_000);
const val = cache.get("key");`,
    endpoints: [
      { method: 'GET',    path: '/api/cache/stats',   body: '—',   response: '{ size, validEntries, maxSize }' },
      { method: 'DELETE', path: '/api/cache/clear',   body: '—',   response: '{ message, entriesRemoved }' },
      { method: 'DELETE', path: '/api/cache/:key',    body: '—',   response: '{ message, deleted }' }
    ]
  },
  {
    id: 'push',
    icon: '🔔',
    name: 'Push Notifications',
    color: '#06b6d4',
    badge: 'Real-time',
    tagline: 'Web Push with VAPID authentication',
    description: 'Browser push notifications via the Web Push Protocol. Broadcast to all subscribers with VAPID authentication. Works across all modern browsers even when the app is not open.',
    features: ['VAPID authentication', 'Broadcast to all subscribers', 'Subscription management', 'Programmatic sendAll API'],
    code: `import { PushNotificationService } from "devstackbackend";

const push = PushNotificationService({
  app,
  publicKey:  process.env.VAPID_PUBLIC_KEY,
  privateKey: process.env.VAPID_PRIVATE_KEY,
  email:      "mailto:admin@example.com",
});

// Broadcast to every subscriber
await push.sendAll({
  title: "New Feature Released! 🎉",
  body:  "Check out what's new",
});

// Generate keys: npx web-push generate-vapid-keys`,
    endpoints: [
      { method: 'POST', path: '/subscribe', body: 'PushSubscription object from browser', response: '{ message: "Subscription added" }' },
      { method: 'POST', path: '/send',      body: '{ title?, body? }',                    response: '{ message, results[] }' }
    ]
  },
  {
    id: 'payment',
    icon: '💳',
    name: 'Payment Service',
    color: '#84cc16',
    badge: 'Commerce',
    tagline: 'Stripe & Razorpay — one unified API',
    description: 'Unified payment integration for Stripe and Razorpay. Server-side payment initiation ensures credentials never reach the client. Includes Razorpay signature verification and Stripe status checks.',
    features: ['Stripe integration', 'Razorpay integration', 'Payment verification', 'Stripe status check', 'Server-side initiation', 'PCI-friendly design'],
    code: `import { PaymentService } from "devstackbackend";

PaymentService(app, {
  stripeSecretKey:   process.env.STRIPE_SECRET_KEY,
  stripePublicKey:   process.env.STRIPE_PUBLIC_KEY,
  razorpayKeyId:     process.env.RAZORPAY_KEY_ID,
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET,
});

// Frontend calls POST /api/payment/create:
// { amount: 1000, currency: "INR", gateway: "razorpay" }
// → { orderId, keyId, amount, currency }
// Then open Razorpay Checkout with the returned data`,
    endpoints: [
      { method: 'POST', path: '/api/payment/create',           body: '{ amount, currency?, gateway }', response: '{ clientSecret } or { orderId, keyId }' },
      { method: 'POST', path: '/api/payment/verify-razorpay',  body: '{ orderId, paymentId, signature }', response: '{ verified, message }' },
      { method: 'GET',  path: '/api/payment/status/:intentId', body: '—',                             response: '{ id, status, amount, currency }' }
    ]
  },
  {
    id: 'logging',
    icon: '📝',
    name: 'Logging Service',
    color: '#94a3b8',
    badge: 'Monitoring',
    tagline: 'Request & error logging out of the box',
    description: 'Comprehensive HTTP request and error logging with timing, optional file output, path-based filtering, and a programmatic API for structured log messages — essential for debugging and production monitoring.',
    features: ['HTTP request logging', 'Error logging + stack traces', 'Optional file output', 'Request timing', 'Path filtering', 'info/warn/error/debug methods'],
    code: `import { LoggingService } from "devstackbackend";

const logger = LoggingService(app, {
  logRequests: true,
  logErrors:   true,
  logToFile:   false, // set true to write to file
});

// Structured log messages
logger.info("Server started",         { port: 3000 });
logger.warn("Memory usage high",      { pct: "85%" });
logger.error("Database error",        { msg: err.message });
logger.debug("Cache miss",            { key: "products" });`,
    endpoints: [
      { method: 'GET', path: '/api/logs/stats', body: '—', response: '{ logRequests, logErrors, logToFile, skipPaths[] }' }
    ]
  },
  {
    id: 'database',
    icon: '🗄️',
    name: 'Database CRUD',
    color: '#f43f5e',
    badge: 'Data Layer',
    tagline: 'Auto-generated RESTful APIs from schema',
    description: 'Define a Mongoose schema once, get a full REST API instantly. Automatic pagination, range filtering (gte/lte/like operators), sorting, field selection, and bulk operations — all production-ready.',
    features: ['Auto REST endpoints', 'Dynamic schema registration', 'Pagination & filtering', 'Range operators (gte/lte/like)', 'Bulk create/update/delete', 'Per-model auth control'],
    code: `import { DatabaseService } from "devstackbackend";

const db = DatabaseService(app, { basePath: "/api" });

db.registerModel("Product", {
  name:     { type: String,  required: true },
  price:    { type: Number,  required: true },
  category: String,
  inStock:  { type: Boolean, default: true },
}, {
  path:           "products",
  requireAuth:    false,
  allowedMethods: ["GET","POST","PUT","DELETE"],
});

// Powerful query params:
// GET /api/products?page=2&limit=20&sort=-createdAt
// GET /api/products?price_min=100&price_max=500
// GET /api/products?name_like=laptop&category=electronics`,
    endpoints: [
      { method: 'GET',    path: '/api/:model',        body: '?page&limit&sort&fields&filters', response: '{ data[], pagination }' },
      { method: 'GET',    path: '/api/:model/:id',    body: '—',                               response: '{ success, data }' },
      { method: 'POST',   path: '/api/:model',        body: 'Model fields JSON',               response: '{ success, data }' },
      { method: 'PUT',    path: '/api/:model/:id',    body: 'Partial model fields',            response: '{ success, data }' },
      { method: 'DELETE', path: '/api/:model/:id',    body: '—',                               response: '{ success, message }' },
      { method: 'POST',   path: '/api/bulk/:model',   body: '{ operation, data/filter }',      response: '{ success, count }' },
      { method: 'GET',    path: '/api/models',        body: '—',                               response: '[ "Product", "Order", … ]' }
    ]
  }
]

/* ================================================================
   RENDER — Features Grid
   ================================================================ */

function renderFeatures () {
  const grid = document.getElementById('features-grid')
  if (!grid) return

  grid.innerHTML = SERVICES.map((svc, i) => `
    <div class="feature-card reveal"
         style="--c: ${svc.color}; animation-delay: ${i * 0.06}s"
         role="listitem"
         data-service="${svc.id}"
         tabindex="0"
         aria-label="${svc.name} — ${svc.badge}">
      <span class="feature-card-icon" aria-hidden="true">${svc.icon}</span>
      <span class="feature-card-badge"
            style="color:${svc.color};
                   background:${svc.color}1a;
                   border-color:${svc.color}44">
        ${svc.badge}
      </span>
      <h3 class="feature-card-name">${svc.name}</h3>
      <p class="feature-card-desc">${svc.description.split('.')[0]}.</p>
      <span class="feature-card-arrow" aria-hidden="true">→</span>
    </div>
  `).join('')

  // Click/Enter on card → jump to services tab
  grid.querySelectorAll('.feature-card').forEach(card => {
    const activate = () => {
      const id = card.dataset.service
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setTimeout(() => activateTab(id), 600)
    }
    card.addEventListener('click', activate)
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') activate() })
  })
}

/* ================================================================
   RENDER — Service Tabs
   ================================================================ */

function renderServiceTabs () {
  const nav     = document.getElementById('services-nav')
  const content = document.getElementById('services-content')
  if (!nav || !content) return

  // Nav buttons
  nav.innerHTML = SERVICES.map((svc, i) => `
    <button class="service-tab-btn ${i === 0 ? 'active' : ''}"
            data-tab="${svc.id}"
            role="tab"
            aria-selected="${i === 0}"
            aria-controls="panel-${svc.id}"
            id="tab-${svc.id}">
      <span class="service-tab-icon" aria-hidden="true">${svc.icon}</span>
      ${svc.name}
    </button>
  `).join('')

  // Panels
  content.innerHTML = SERVICES.map((svc, i) => {
    const endpointRows = svc.endpoints.length
      ? svc.endpoints.map(ep => `
          <tr>
            <td><span class="method-badge method-${ep.method}">${ep.method}</span></td>
            <td><span class="endpoint-path">${ep.path}</span></td>
            <td><span class="endpoint-body">${ep.body}</span></td>
            <td style="color: var(--text-secondary); font-size:.82rem">${ep.response}</td>
          </tr>
        `).join('')
      : null

    const endpointsHtml = endpointRows
      ? `<p class="service-section-label">Endpoints</p>
         <table class="endpoints-table">
           <thead>
             <tr>
               <th>Method</th><th>Path</th>
               <th>Request Body</th><th>Response</th>
             </tr>
           </thead>
           <tbody>${endpointRows}</tbody>
         </table>`
      : `<p class="no-endpoints">This service has no standalone HTTP endpoints — it is used programmatically.</p>`

    return `
      <div class="service-panel ${i === 0 ? 'active' : ''}"
           id="panel-${svc.id}"
           role="tabpanel"
           aria-labelledby="tab-${svc.id}">

        <div class="service-panel-header">
          <span class="service-panel-icon" aria-hidden="true">${svc.icon}</span>
          <div class="service-panel-meta">
            <span class="service-panel-badge"
                  style="color:${svc.color};
                         background:${svc.color}18;
                         border-color:${svc.color}40">
              ${svc.badge}
            </span>
            <h3 class="service-panel-title">${svc.name}</h3>
            <p class="service-panel-tagline">${svc.tagline}</p>
          </div>
        </div>

        <p class="service-panel-desc"
           style="border-left-color:${svc.color}">
          ${svc.description}
        </p>

        <div class="service-features">
          ${svc.features.map(f => `
            <span class="service-feature-badge">${f}</span>
          `).join('')}
        </div>

        <p class="service-section-label">Usage</p>
        <div class="code-block">
          <div class="code-header">
            <span class="code-lang">javascript</span>
            <button class="copy-btn" data-code="${escapeAttr(svc.code)}" aria-label="Copy ${svc.name} code">Copy</button>
          </div>
          <pre><code class="language-javascript">${escapeHtml(svc.code)}</code></pre>
        </div>

        ${endpointsHtml}
      </div>
    `
  }).join('')
}

/* ================================================================
   RENDER — API Reference Table
   ================================================================ */

function renderApiTable () {
  const tbody = document.getElementById('api-tbody')
  if (!tbody) return

  const rows = []
  SERVICES.forEach(svc => {
    svc.endpoints.forEach(ep => {
      rows.push(`
        <tr data-search="${svc.name.toLowerCase()} ${ep.method.toLowerCase()} ${ep.path.toLowerCase()} ${ep.body.toLowerCase()}">
          <td><span class="api-service-label">${svc.icon} ${svc.name}</span></td>
          <td><span class="method-badge method-${ep.method}">${ep.method}</span></td>
          <td><span class="endpoint-path">${ep.path}</span></td>
          <td><span class="endpoint-body">${ep.body}</span></td>
          <td style="color:var(--text-secondary);font-size:.82rem">${ep.response}</td>
        </tr>
      `)
    })
  })

  tbody.innerHTML = rows.join('')
}

/* ================================================================
   PARTICLE SYSTEM — Canvas background
   ================================================================ */

class ParticleSystem {
  constructor (canvas) {
    this.canvas  = canvas
    this.ctx     = canvas.getContext('2d')
    this.pts     = []
    this.mouse   = { x: -9999, y: -9999 }
    this.running = true

    this.resize()
    this.spawn()
    this.bindEvents()
    this.loop()
  }

  resize () {
    this.canvas.width  = window.innerWidth
    this.canvas.height = window.innerHeight
  }

  spawn () {
    const count = Math.min(90, Math.floor((this.canvas.width * this.canvas.height) / 14000))
    const colors = ['#6366f1', '#8b5cf6', '#22d3ee', '#6366f1', '#8b5cf6']
    this.pts = Array.from({ length: count }, () => ({
      x:   Math.random() * this.canvas.width,
      y:   Math.random() * this.canvas.height,
      vx:  (Math.random() - 0.5) * 0.55,
      vy:  (Math.random() - 0.5) * 0.55,
      r:   Math.random() * 1.8 + 0.8,
      col: colors[Math.floor(Math.random() * colors.length)],
      a:   Math.random() * 0.45 + 0.2
    }))
  }

  bindEvents () {
    let resizeTimer
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => { this.resize(); this.spawn() }, 200)
    })
    document.addEventListener('mousemove', e => {
      this.mouse.x = e.clientX
      this.mouse.y = e.clientY
    })
    document.addEventListener('mouseleave', () => {
      this.mouse.x = -9999
      this.mouse.y = -9999
    })
  }

  connect () {
    const MAX = 130
    const { pts, ctx } = this
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x
        const dy = pts[i].y - pts[j].y
        const d  = Math.sqrt(dx * dx + dy * dy)
        if (d < MAX) {
          ctx.beginPath()
          ctx.strokeStyle = `rgba(99,102,241,${(1 - d / MAX) * 0.22})`
          ctx.lineWidth   = 1
          ctx.moveTo(pts[i].x, pts[i].y)
          ctx.lineTo(pts[j].x, pts[j].y)
          ctx.stroke()
        }
      }
    }
  }

  loop () {
    if (!this.running) return
    const { ctx, canvas, mouse, pts } = this

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    pts.forEach(p => {
      // Gentle mouse attraction
      const dx = mouse.x - p.x
      const dy = mouse.y - p.y
      const d  = Math.sqrt(dx * dx + dy * dy)
      if (d < 180) {
        p.vx += (dx / d) * 0.025
        p.vy += (dy / d) * 0.025
      }

      // Velocity damping + speed cap
      p.vx *= 0.985
      p.vy *= 0.985
      const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
      if (spd > 1.6) { p.vx = (p.vx / spd) * 1.6; p.vy = (p.vy / spd) * 1.6 }

      p.x += p.vx
      p.y += p.vy

      // Wrap around edges
      if (p.x < -5)             p.x = canvas.width  + 5
      if (p.x > canvas.width  + 5) p.x = -5
      if (p.y < -5)             p.y = canvas.height + 5
      if (p.y > canvas.height + 5) p.y = -5

      // Draw dot
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle   = p.col
      ctx.globalAlpha = p.a
      ctx.fill()
      ctx.globalAlpha = 1
    })

    this.connect()
    requestAnimationFrame(() => this.loop())
  }

  destroy () { this.running = false }
}

/* ================================================================
   TAB SWITCHING
   ================================================================ */

function initTabs () {
  const nav = document.getElementById('services-nav')
  if (!nav) return

  nav.addEventListener('click', e => {
    const btn = e.target.closest('.service-tab-btn')
    if (!btn) return
    activateTab(btn.dataset.tab)
  })
}

function activateTab (id) {
  // Update buttons
  document.querySelectorAll('.service-tab-btn').forEach(btn => {
    const active = btn.dataset.tab === id
    btn.classList.toggle('active', active)
    btn.setAttribute('aria-selected', active)
  })

  // Update panels
  document.querySelectorAll('.service-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === `panel-${id}`)
  })

  // Highlight code in newly active panel
  const panel = document.getElementById(`panel-${id}`)
  if (panel) {
    panel.querySelectorAll('pre code:not(.hljs-processed)').forEach(el => {
      hljs.highlightElement(el)
      el.classList.add('hljs-processed')
    })
  }

  // Scroll tab button into view (for horizontal nav on mobile)
  const activeBtn = document.querySelector(`.service-tab-btn[data-tab="${id}"]`)
  activeBtn?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
}

/* ================================================================
   COPY TO CLIPBOARD
   ================================================================ */

function showToast (msg = 'Copied to clipboard!') {
  const toast = document.getElementById('toast')
  if (!toast) return
  toast.textContent = msg
  toast.innerHTML   = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg> ${msg}`
  toast.classList.add('show')
  setTimeout(() => toast.classList.remove('show'), 2400)
}

async function copyText (text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity  = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
    return true
  }
}

function initCopyButtons () {
  document.addEventListener('click', async e => {
    const btn = e.target.closest('.copy-btn, .install-copy')
    if (!btn) return

    const code = btn.dataset.code ?? ''
    if (!code) return

    await copyText(code)
    showToast()

    const prev = btn.textContent
    if (btn.classList.contains('copy-btn')) {
      btn.textContent = '✓ Copied'
      btn.classList.add('copied')
      setTimeout(() => {
        btn.textContent = prev
        btn.classList.remove('copied')
      }, 2000)
    }
  })
}

/* ================================================================
   NAVIGATION — Sticky, mobile menu, active link
   ================================================================ */

function initNav () {
  const nav    = document.getElementById('nav')
  const toggle = document.getElementById('nav-toggle')
  const links  = document.getElementById('nav-links')

  // Scroll → sticky class
  const onScroll = () => {
    nav?.classList.toggle('scrolled', window.scrollY > 24)
    updateActiveLink()
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  // Mobile toggle
  toggle?.addEventListener('click', () => {
    const open = links?.classList.toggle('open')
    toggle.classList.toggle('open', open)
    toggle.setAttribute('aria-expanded', open)
  })

  // Close mobile nav when link is clicked
  links?.addEventListener('click', e => {
    if (e.target.classList.contains('nav-link')) {
      links.classList.remove('open')
      toggle?.classList.remove('open')
      toggle?.setAttribute('aria-expanded', 'false')
    }
  })
}

function updateActiveLink () {
  const sections = ['home','features','quickstart','services','api-ref','env']
  const scrollY  = window.scrollY + 100

  let current = sections[0]
  sections.forEach(id => {
    const el = document.getElementById(id)
    if (el && el.offsetTop <= scrollY) current = id
  })

  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href')?.replace('#', '')
    link.classList.toggle('active', href === current)
  })
}

/* ================================================================
   SCROLL ANIMATIONS — IntersectionObserver
   ================================================================ */

function initScrollAnimations () {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        io.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })

  document.querySelectorAll('.reveal').forEach(el => io.observe(el))
}

/* ================================================================
   COUNT-UP ANIMATION
   ================================================================ */

function animateCounter (el) {
  const target = parseInt(el.dataset.target, 10)
  const suffix = el.dataset.suffix ?? ''
  const dur    = 1800
  const step   = 16
  const steps  = dur / step
  const inc    = target / steps
  let current  = 0

  const timer = setInterval(() => {
    current += inc
    if (current >= target) {
      current = target
      clearInterval(timer)
    }
    el.textContent = Math.floor(current) + suffix
  }, step)
}

function initCounters () {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target)
        io.unobserve(entry.target)
      }
    })
  }, { threshold: 0.5 })

  document.querySelectorAll('.stat-number').forEach(el => io.observe(el))
}

/* ================================================================
   API SEARCH
   ================================================================ */

function initApiSearch () {
  const input = document.getElementById('api-search')
  const tbody = document.getElementById('api-tbody')
  if (!input || !tbody) return

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase()

    // Remove old no-results row
    tbody.querySelectorAll('.api-no-results-row').forEach(r => r.remove())

    let visible = 0
    tbody.querySelectorAll('tr[data-search]').forEach(row => {
      const match = !q || row.dataset.search.includes(q)
      row.style.display = match ? '' : 'none'
      if (match) visible++
    })

    if (visible === 0 && q) {
      const tr = document.createElement('tr')
      tr.className = 'api-no-results-row'
      tr.innerHTML = `<td colspan="5" class="api-no-results">No endpoints match "<strong>${q}</strong>"</td>`
      tbody.appendChild(tr)
    }
  })
}

/* ================================================================
   HELPERS
   ================================================================ */

function escapeHtml (str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeAttr (str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/* ================================================================
   INIT
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Render dynamic content
  renderFeatures()
  renderServiceTabs()
  renderApiTable()

  // Highlight all static code blocks
  document.querySelectorAll('pre code').forEach(el => {
    hljs.highlightElement(el)
    el.classList.add('hljs-processed')
  })

  // Highlight first service panel's code
  const firstPanel = document.querySelector('.service-panel.active')
  firstPanel?.querySelectorAll('pre code').forEach(el => {
    if (!el.classList.contains('hljs-processed')) {
      hljs.highlightElement(el)
      el.classList.add('hljs-processed')
    }
  })

  // Kick off all interactions
  new ParticleSystem(document.getElementById('particle-canvas'))
  initNav()
  initTabs()
  initCopyButtons()
  initScrollAnimations()
  initCounters()
  initApiSearch()
})
