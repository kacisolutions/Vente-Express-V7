const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.use("/api/kpi", require("./routes/kpi"));

app.get("/", (req,res)=>{
  res.send("Investor Dashboard API (Mongo) Running 🚀");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>{
  console.log("Server running on", PORT);
});
