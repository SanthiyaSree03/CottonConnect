const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const enquiryRoutes = require("./routes/enquiryRoutes");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("CottonConnect Backend Server is Running!");
});

// Test API
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "CottonConnect API is working!",
  });
});

// Enquiry routes
app.use("/api/enquiries", enquiryRoutes);

// Authentication routes
app.use("/api/auth", authRoutes);

// Product routes
app.use("/api/products", productRoutes);

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`CottonConnect backend running on port ${PORT}`);
  });
};

startServer();
