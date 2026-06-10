const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const express = require('express');
const cors = require('cors');

// ✅ EXISTING ROUTES
const ordersRouter = require('./routes/orders');
const aiRouter = require('./routes/ai');
const walletRouter = require('./routes/wallet');
const authRouter = require('./routes/auth');
const vendorsRouter = require('./routes/vendors');

// ✅ ORACLE ROUTER (IMPORTANT)
const oracleRouter = require('../oracle-api-simulator');

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/ai', aiRouter);
app.use('/api/wallet', walletRouter);
app.use('/api/vendors', vendorsRouter);

// 🔥 ORACLE API (THIS IS KEY)
app.use('/api/oracle', oracleRouter);

// Health check
app.get('/health', (_, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 API running on http://localhost:${PORT}`);
});
