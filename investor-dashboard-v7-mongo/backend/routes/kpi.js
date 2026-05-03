const router = require("express").Router();
const User = require("../models/User");
const Order = require("../models/Order");
const Ledger = require("../models/Ledger");

router.get("/", async (req,res)=>{

  const users = await User.countDocuments();
  const orders = await Order.countDocuments();

  const revenueAgg = await Ledger.aggregate([
    { $group: { _id: null, total: { $sum: "$amount" } } }
  ]);

  const revenue = revenueAgg[0]?.total || 0;

  res.json({
    users,
    orders,
    revenue,
    growth: "N/A",
    mrr: revenue / 12,
    gmv: revenue * 1.2
  });

});

module.exports = router;
