// ── LOAD ENV ─────────────────────────────────────────────
require('dotenv').config();

// ── IMPORTS ──────────────────────────────────────────────
const express   = require('express');
const cors      = require('cors');
const helmet    = require('helmet');
const rateLimit = require('express-rate-limit');

// ── ROUTES ────────────────────────────────────────────────
const authRoutes      = require('./src/middleware/auth');
const favoritesRoutes = require('./src/routes/favorites');
const checklistRoutes = require('./src/routes/checklist');

// ── INIT APP ─────────────────────────────────────────────
const app  = express();
const PORT = process.env.PORT || 3001;

// ── SECURITY ──────────────────────────────────────────────
app.use(helmet());

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map(o => o.trim())
  .filter(Boolean);

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error(`CORS: ${origin} not allowed`));
  },
  credentials: true,
}));

app.use(express.json({ limit: '10kb' }));

// ── RATE LIMITING ─────────────────────────────────────────
app.use('/api/auth', rateLimit({
  windowMs: 15 * 60 * 1000, max: 20,
  message: { error: 'Too many attempts. Try again in 15 minutes.' },
}));

app.use('/api', rateLimit({
  windowMs: 60 * 1000, max: 100,
  message: { error: 'Too many requests. Slow down.' },
}));

// ── ROUTES ────────────────────────────────────────────────
app.use('/api/auth',      authRoutes);
app.use('/api/favorites', favoritesRoutes);
app.use('/api/checklist', checklistRoutes);

// ── HEALTH CHECK ─────────────────────────────────────────
app.get('/health', (req, res) =>
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
);

// ── 404 & ERROR HANDLER ──────────────────────────────────
app.use((req, res) =>
  res.status(404).json({ error: `${req.method} ${req.path} not found` })
);

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: 'Unexpected server error.' });
});

// ── START SERVER ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  ⬡  DevKit API`);
  console.log(`  🚀 http://localhost:${PORT}`);
  console.log(`  🩺 http://localhost:${PORT}/health\n`);
});
