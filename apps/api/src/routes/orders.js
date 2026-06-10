const express = require('express');
const router = express.Router(); // 🔥 REQUIRED

const supabase = require('../lib/supabase');
const authMiddleware = require('../middleware/auth');
const { analyzeOrder } = require('../services/aiService');
const { generateQRCode } = require('../utils/qr');
const { readVendorsCSV } = require('../utils/csv');
const { fetchVendorsFromAPI } = require('../utils/vendorAPI');

// GET all orders
router.get('/', authMiddleware, async (req, res) => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', req.user.userId)
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// GET single order
router.get('/:id', authMiddleware, async (req, res) => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', req.params.id)
    .eq('user_id', req.user.userId)
    .single();

  if (error) return res.status(404).json({ error: 'Order not found' });
  res.json(data);
});

// 🔥 POST — CREATE ORDER
router.post('/', authMiddleware, async (req, res) => {
  const { item_name, description, budget, quantity, delivery_timeline } = req.body;

  if (!item_name) {
    return res.status(400).json({ error: 'item_name is required' });
  }

  try {
    // STEP 1 — QR
    const orderId = "ORD-" + Date.now();
    const qrCode = await generateQRCode(orderId);

    // STEP 2 — AI
    let aiAnalysis = null;
    try {
      aiAnalysis = await analyzeOrder({ item_name, description, budget, quantity });
    } catch (e) {
      console.warn('AI analysis skipped:', e.message);
    }

    // STEP 3 — HYBRID ORACLE 🚀
    let vendors;
    let source = "CSV";

    try {
      console.log("🌐 Trying real API...");
      vendors = await fetchVendorsFromAPI(item_name);

      if (!vendors || vendors.length === 0) {
        throw new Error("Empty API response");
      }

      console.log("✅ Using API data");
      source = "API";

    } catch (err) {
      console.log("⚠️ API failed, using CSV fallback");
      vendors = await readVendorsCSV();
      source = "CSV";
    }

    // STEP 4 — SELECT BEST VENDOR
    const selectedVendor = vendors.sort((a, b) => {
      return (a.price - b.price) ||
             (b.rating - a.rating) ||
             (a.delivery_days - b.delivery_days);
    })[0];

    console.log("Selected Vendor:", selectedVendor);
    console.log("Data Source:", source);

    // STEP 5 — INSERT
    const { data, error } = await supabase
      .from('orders')
      .insert({
        user_id: req.user.userId,
        item_name,
        description,
        budget: budget || 0,
        quantity: quantity || 1,
        delivery_timeline,
        status: 'pending',
        ai_suggestions: aiAnalysis,
        payment_status: 'unpaid',
        vendor_name: selectedVendor.vendor,
      })
      .select()
      .single();

    if (error) return res.status(500).json({ error: error.message });

    // STEP 6 — RESPONSE
    res.status(201).json({
      ...data,
      qrCode,
      orderId,
      selectedVendor,
      source, // 🔥 IMPORTANT
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Order creation failed" });
  }
});

// PATCH order
router.patch('/:id', authMiddleware, async (req, res) => {
  const allowed = ['status', 'payment_status', 'tx_id'];
  const updates = {};

  for (const key of allowed) {
    if (req.body[key] !== undefined) {
      updates[key] = req.body[key];
    }
  }

  const { data, error } = await supabase
    .from('orders')
    .update(updates)
    .eq('id', req.params.id)
    .eq('user_id', req.user.userId)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// DELETE
router.delete('/:id', authMiddleware, async (req, res) => {
  const { error } = await supabase
    .from('orders')
    .delete()
    .eq('id', req.params.id)
    .eq('user_id', req.user.userId);

  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: 'Order deleted' });
});

module.exports = router; // 🔥 REQUIRED
