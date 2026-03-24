import { Request, Response } from "express";
import { users, User } from "../models/User";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Secret key για JWT (όταν πας production, βάλε env variable)
const JWT_SECRET = "your_super_secret_key";

// Register
export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  // Έλεγχος αν υπάρχει ήδη χρήστης
  const existingUser = users.find(u => u.email === email);
  if (existingUser) return res.status(400).json({ message: "User exists" });

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser: User = { id: Date.now(), email, password: hashedPassword };
  users.push(newUser);

  res.status(201).json({ message: "User registered" });
};

// Login
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
};