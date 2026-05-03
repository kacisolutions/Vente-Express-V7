const mongoose = require("mongoose");

const LedgerSchema = new mongoose.Schema({
  amount: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Ledger", LedgerSchema);
