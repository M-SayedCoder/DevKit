// src/routes/favorites.js
const router = require('express').Router();
const pool   = require('../db/pool');
const { authMiddleware } = require('../middleware/auth');

router.use(authMiddleware);

// ── GET all favorites ──────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT strategy_id, created_at FROM favorites WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json({ favorites: result.rows.map(r => r.strategy_id) });
  } catch (err) {
    console.error('Get favorites error:', err.message);
    res.status(500).json({ error: 'Server error.' });
  }
});

// ── TOGGLE favorite ────────────────────────────────────────
router.post('/toggle/:strategyId', async (req, res) => {
  const { strategyId } = req.params;

  if (!strategyId || strategyId.length > 50) {
    return res.status(400).json({ error: 'Invalid strategy ID.' });
  }

  try {
    const existing = await pool.query(
      'SELECT id FROM favorites WHERE user_id = $1 AND strategy_id = $2',
      [req.user.id, strategyId]
    );

    if (existing.rows.length > 0) {
      await pool.query(
        'DELETE FROM favorites WHERE user_id = $1 AND strategy_id = $2',
        [req.user.id, strategyId]
      );
      res.json({ saved: false, message: 'Removed from favorites.' });
    } else {
      await pool.query(
        'INSERT INTO favorites (user_id, strategy_id) VALUES ($1, $2)',
        [req.user.id, strategyId]
      );
      res.json({ saved: true, message: 'Strategy saved to favorites!' });
    }
  } catch (err) {
    console.error('Toggle favorite error:', err.message);
    res.status(500).json({ error: 'Server error.' });
  }
});

// ── DELETE specific favorite ───────────────────────────────
router.delete('/:strategyId', async (req, res) => {
  const { strategyId } = req.params;

  try {
    await pool.query(
      'DELETE FROM favorites WHERE user_id = $1 AND strategy_id = $2',
      [req.user.id, strategyId]
    );
    res.json({ message: 'Removed from favorites.' });
  } catch (err) {
    console.error('Delete favorite error:', err.message);
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;