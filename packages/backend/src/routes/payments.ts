import { Router } from "express";
import { prisma } from "../index";
import { authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();

router.get("/", async (_, res) => {
  const payments = await prisma.payment.findMany({ include: { merchant: true }, orderBy: { createdAt: "desc" } });
  res.json(payments);
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const { merchantId, amount, carbonTax, txHash } = req.body;
  const payment = await prisma.payment.create({
    data: { merchantId, payerWallet: req.wallet!, amount, carbonTax, txHash },
  });
  await prisma.merchant.update({
    where: { id: merchantId },
    data: { totalReceived: { increment: amount - carbonTax }, totalCarbonTax: { increment: carbonTax } },
  });
  res.status(201).json(payment);
});

export default router;
