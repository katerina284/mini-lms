import express from "express";
import { verifyToken } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", verifyToken, (req, res) => {
  const user = (req as any).user; // 👈 απλό hack

  res.json({
    message: "This is a protected route",
    user: user,
  });
});

export default router;