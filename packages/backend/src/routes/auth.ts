import { Router } from "express";
import jwt from "jsonwebtoken";
import { ethers } from "ethers";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "ecoflow-hackathon-secret-2024";

router.post("/connect-wallet", (req, res) => {
  const { wallet, role, signature, message } = req.body;
  if (!wallet || !role) return res.status(400).json({ error: "wallet and role required" });

  // For hackathon: simplified auth (skip signature verification for demo)
  if (!ethers.isAddress(wallet)) return res.status(400).json({ error: "Invalid wallet address" });

  const token = jwt.sign({ wallet, role }, JWT_SECRET, { expiresIn: "24h" });
  res.json({ token, wallet, role });
});

export default router;
