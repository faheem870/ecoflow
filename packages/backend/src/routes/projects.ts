import { Router } from "express";
import { prisma } from "../index";
import { authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();

router.get("/", async (_, res) => {
  const projects = await prisma.project.findMany({
    include: { verifications: true, carbonCredits: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(projects);
});

router.get("/:id", async (req, res) => {
  const project = await prisma.project.findUnique({
    where: { id: req.params.id },
    include: { verifications: true, carbonCredits: true },
  });
  if (!project) return res.status(404).json({ error: "Not found" });
  res.json(project);
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const { name, description, location, methodology, estimatedCredits, imageUrl } = req.body;
  const project = await prisma.project.create({
    data: { name, description, location, methodology, estimatedCredits, imageUrl, ownerWallet: req.wallet! },
  });
  res.status(201).json(project);
});

export default router;
