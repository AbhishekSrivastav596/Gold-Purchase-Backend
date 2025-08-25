const mongoose = require('mongoose');

const PurchaseSchema = new mongoose.Schema({
  userId: String,
  goldAmount: Number,
  goldPrice: Number,
  totalCost: Number,
  timestamp: { type: Date, default: Date.now }
});
module.exports = mongoose.model("Purchase", PurchaseSchema);