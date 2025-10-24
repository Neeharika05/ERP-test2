// server.js
// -----------------------------
// Main entry point for backend
// -----------------------------

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import orderRoutes from "./routes/orderRoutes.js";

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Middleware to handle JSON and CORS
app.use(express.json());
app.use(cors());

// Connect to MongoDB
connectDB();

// Base API route
app.use("/api/orders", orderRoutes);

// Default route for testing
app.get("/", (req, res) => {
  res.send("Aruwa CRM Backend is Running...");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
