import { Router } from "express";
import { prisma } from "../index";
import { authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();

router.get("/", async (_, res) => {
  const verifications = await prisma.verification.findMany({
    include: { project: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(verifications);
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const { projectId, status, notes, score } = req.body;
  const verification = await prisma.verification.create({
    data: { projectId, verifierWallet: req.wallet!, status, notes, score },
  });
  if (status === "approved") {
    await prisma.project.update({ where: { id: projectId }, data: { status: "verified" } });
  } else if (status === "rejected") {
    await prisma.project.update({ where: { id: projectId }, data: { status: "rejected" } });
  }
  res.status(201).json(verification);
});

export default router;
