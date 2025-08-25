const express = require("express");
const router = express.Router();
const Purchase = require('../models/PurchaseSchema');

router.post("/", async (req, res) => {
  const { userId, amountInGrams } = req.body;

  try {
    const goldPricePerGram = 6000; 

    const totalCost = amountInGrams * goldPricePerGram;

    const purchase = new Purchase({
      userId,
      goldAmount: amountInGrams,
      goldPrice: goldPricePerGram,
      totalCost,
    });
    await purchase.save();

    res.json({
      message: "🎉 Purchase Successful!",
      purchaseDetails: {
        userId,
        goldAmount: amountInGrams,
        goldPricePerGram,
        totalCost,
      },
    });
  } catch (error) {
    console.error("❌ Error in purchase route:", error.message);
    res.status(500).json({ error: "Purchase failed" });
  }
});

module.exports = router;
