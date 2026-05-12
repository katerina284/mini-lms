import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes";
import profileRoutes from "./routes/profile";
import crypto from "crypto";

(global as any).crypto = crypto;
dotenv.config(); // 👈 φορτώνει .env

const app = express();
const PORT = 5000;

// middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI!)
  .then(() => console.log("MongoDB connected ✅"))
  .catch((err) => console.log("Mongo error ❌", err));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);

// test route
app.get("/api/test", (req, res) => {
  res.send("API is working 🚀");
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});