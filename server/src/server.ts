import express from "express";
import authRoutes from "./routes/authRoutes"; // <-- εδώ το import

const app = express();
const PORT = 5000;

// middleware
app.use(express.json());

// auth routes
app.use("/api/auth", authRoutes); // <-- εδώ προσθέτουμε τα auth routes

// test route
app.get("/api/test", (req, res) => {
  res.send("API is working 🚀");
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});