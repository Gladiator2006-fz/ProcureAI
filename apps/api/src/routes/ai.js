const express = require('express');
const router = express.Router();
const axios = require('axios');

router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message required" });
    }

    // 🧠 STEP 1: Extract category (SMART FIX)
    let query = message.toLowerCase();

    if (query.includes("laptop")) query = "laptop";
    else if (query.includes("watch")) query = "watch";
    else if (query.includes("phone")) query = "phone";
    else query = "laptop"; // fallback

    // 🧠 STEP 2: CALL ORACLE API
    let vendors = [];

    try {
      const oracleRes = await axios.get(
        `http://localhost:4000/api/oracle/vendors/search?q=${query}`
      );

      vendors = oracleRes?.data?.data?.vendors || [];

    } catch (err) {
      console.error("Oracle API error:", err.message);
    }

    // ❌ If no vendors
    if (!vendors.length) {
      return res.json({
        reply: {
          vendors: ["No vendors found"],
          unit_cost: 0,
          total_cost: 0,
          quantity: 1,
          delivery_time: "N/A",
          risk: "Unknown"
        },
        source: "FALLBACK"
      });
    }

    // 🏆 STEP 3: BEST VENDOR LOGIC
    const best = vendors.sort((a, b) =>
      (a.unitPrice - b.unitPrice) ||
      (b.rating - a.rating) ||
      (a.deliveryDays - b.deliveryDays)
    )[0];

    // 🤖 STEP 4: RESPONSE FORMAT
    const reply = {
      vendors: vendors.map(v => v.vendorName),
      unit_cost: best.unitPrice,
      total_cost: best.unitPrice,
      quantity: 1,
      delivery_time: best.deliveryDays + " days",
      risk: best.rating > 4.3 ? "Low" : "Medium"
    };

    res.json({
      reply,
      source: "ORACLE_API"
    });

  } catch (err) {
    console.error("AI ROUTE ERROR:", err);
    res.status(500).json({ error: "AI processing failed" });
  }
});

module.exports = router;
