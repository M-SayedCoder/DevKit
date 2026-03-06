// src/routes/checklist.js
const router = require('express').Router();
const pool   = require('../db/pool');
const { authMiddleware } = require('../middleware/auth');

router.use(authMiddleware);

// ── GET checklist state ────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT item_id, checked FROM checklist_state WHERE user_id = $1',
      [req.user.id]
    );

    const state = {};
    result.rows.forEach(row => { state[row.item_id] = row.checked; });

    res.json({ checklist: state });
  } catch (err) {
    console.error('Get checklist error:', err.message);
    res.status(500).json({ error: 'Server error.' });
  }
});

// ── TOGGLE single item ─────────────────────────────────────
router.post('/toggle/:itemId', async (req, res) => {
  const { itemId } = req.params;

  if (!itemId || itemId.length > 50) {
    return res.status(400).json({ error: 'Invalid item ID.' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO checklist_state (user_id, item_id, checked, updated_at)
       VALUES ($1, $2, TRUE, NOW())
       ON CONFLICT (user_id, item_id)
       DO UPDATE SET
         checked    = NOT checklist_state.checked,
         updated_at = NOW()
       RETURNING checked`,
      [req.user.id, itemId]
    );

    res.json({ itemId, checked: result.rows[0].checked });
  } catch (err) {
    console.error('Toggle checklist error:', err.message);
    res.status(500).json({ error: 'Server error.' });
  }
});

// ── BULK SAVE checklist state ──────────────────────────────
router.put('/', async (req, res) => {
  const { state } = req.body;

  if (!state || typeof state !== 'object') {
    return res.status(400).json({ error: 'Invalid checklist state.' });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    for (const [itemId, checked] of Object.entries(state)) {
      if (typeof checked !== 'boolean' || itemId.length > 50) continue;

      await client.query(
        `INSERT INTO checklist_state (user_id, item_id, checked, updated_at)
         VALUES ($1, $2, $3, NOW())
         ON CONFLICT (user_id, item_id)
         DO UPDATE SET checked = $3, updated_at = NOW()`,
        [req.user.id, itemId, checked]
      );
    }

    await client.query('COMMIT');
    res.json({ message: 'Checklist saved.' });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Bulk save checklist error:', err.message);
    res.status(500).json({ error: 'Server error.' });
  } finally {
    client.release();
  }
});

// ── RESET checklist ────────────────────────────────────────
router.delete('/reset', async (req, res) => {
  try {
    await pool.query('DELETE FROM checklist_state WHERE user_id = $1', [req.user.id]);
    res.json({ message: 'Checklist reset.' });
  } catch (err) {
    console.error('Reset checklist error:', err.message);
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;