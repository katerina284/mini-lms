import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = "your_super_secret_key";

interface JwtPayload {
  id: number;
  email: string;
}

export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    (req as any).user = decoded; // 👈 ΕΔΩ ΤΟ FIX

    next();
  } catch (err) {
    res.status(403).json({ message: "Invalid token" });
  }
};