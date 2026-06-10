const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const supabase = require('../lib/supabase');

// GET /api/vendors — list all vendors
router.get('/', authMiddleware, async (req, res) => {
  const { data, error } = await supabase
    .from('vendors')
    .select('*')
    .order('rating', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// GET /api/vendors/:id
router.get('/:id', authMiddleware, async (req, res) => {
  const { data, error } = await supabase
    .from('vendors')
    .select('*')
    .eq('id', req.params.id)
    .single();

  if (error) return res.status(404).json({ error: 'Vendor not found' });
  res.json(data);
});

module.exports = router;
