import { Router } from "express";
import { prisma } from "../index";
import { authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();

router.get("/", async (req, res) => {
  const where: any = {};
  if (req.query.status) where.status = req.query.status;
  if (req.query.owner) where.ownerWallet = req.query.owner;
  const credits = await prisma.carbonCredit.findMany({
    where,
    include: { project: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(credits);
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const { projectId, tonnes, priceUsd, vintage, tokenId } = req.body;
  const credit = await prisma.carbonCredit.create({
    data: { projectId, tonnes, priceUsd, vintage, tokenId, ownerWallet: req.wallet!, status: "active" },
  });
  res.status(201).json(credit);
});

router.patch("/:id", authMiddleware, async (req: AuthRequest, res) => {
  const credit = await prisma.carbonCredit.update({
    where: { id: req.params.id },
    data: req.body,
  });
  res.json(credit);
});

export default router;
