const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  amount: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", OrderSchema);
