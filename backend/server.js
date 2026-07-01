const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const noteRoutes = require("./routes/noteRoutes");

connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/notes", noteRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("🚀 Smart Notes Manager Backend is Running!");
});

// Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});