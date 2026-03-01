import { Router } from "express";
import { prisma } from "../index";
import { authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();

router.get("/", async (_, res) => {
  const merchants = await prisma.merchant.findMany({ include: { payments: true }, orderBy: { createdAt: "desc" } });
  res.json(merchants);
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const { name, category } = req.body;
  const merchant = await prisma.merchant.create({
    data: { name, category, walletAddress: req.wallet! },
  });
  res.status(201).json(merchant);
});

export default router;
