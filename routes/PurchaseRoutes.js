const express = require("express");
const router = express.Router();
const Purchase = require('../models/PurchaseSchema');
router.get("/", async (req, res) => {
  try {
    const purchases = await Purchase.find({ userId: req.params.userId });
    res.json(purchases);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch purchases" });
  }
});

module.exports = router;
