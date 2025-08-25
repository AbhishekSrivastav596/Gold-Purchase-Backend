const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
require('./config/db');
dotenv.config();
const app = express();
app.use(express.json());
const ChatRoutes = require("./routes/chatRoutes");
const GoldRoutes = require("./routes/goldRoutes");
const PurchaseRoutes = require("./routes/PurchaseRoutes");


app.use("/api/chat", ChatRoutes);
app.use("/api/buy-gold", GoldRoutes);
app.use("/api/purchases", PurchaseRoutes);



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
