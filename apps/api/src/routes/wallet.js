const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { checkBalance, sendAlgo, createEscrowTransaction, getTransactionHistory } = require('../lib/algorand');

// GET /api/wallet/balance?address=XXX
router.get('/balance', authMiddleware, async (req, res) => {
  const { address } = req.query;
  if (!address) return res.status(400).json({ error: 'address query param required' });

  try {
    const balance = await checkBalance(address);
    res.json(balance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/wallet/transactions?address=XXX
router.get('/transactions', authMiddleware, async (req, res) => {
  const { address, limit } = req.query;
  if (!address) return res.status(400).json({ error: 'address query param required' });

  try {
    const txns = await getTransactionHistory(address, parseInt(limit) || 10);
    res.json(txns);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/wallet/send — send ALGO (mirrors send_algo.py)
router.post('/send', authMiddleware, async (req, res) => {
  const { senderMnemonic, receiverAddress, amountAlgo } = req.body;
  if (!senderMnemonic || !receiverAddress || !amountAlgo) {
    return res.status(400).json({ error: 'senderMnemonic, receiverAddress, and amountAlgo required' });
  }

  try {
    const result = await sendAlgo({ senderMnemonic, receiverAddress, amountAlgo });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/wallet/escrow — create escrow for an order
router.post('/escrow', authMiddleware, async (req, res) => {
  const { buyerMnemonic, escrowAddress, amountAlgo, orderId } = req.body;
  if (!buyerMnemonic || !escrowAddress || !amountAlgo || !orderId) {
    return res.status(400).json({ error: 'All fields required: buyerMnemonic, escrowAddress, amountAlgo, orderId' });
  }

  try {
    const result = await createEscrowTransaction({ buyerMnemonic, escrowAddress, amountAlgo, orderId });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
