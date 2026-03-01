import { Router } from "express";
import { prisma } from "../index";

const router = Router();

router.get("/", async (_, res) => {
  const [projects, credits, merchants, payments, envData] = await Promise.all([
    prisma.project.count(),
    prisma.carbonCredit.aggregate({ _sum: { tonnes: true }, _count: true }),
    prisma.merchant.count(),
    prisma.payment.aggregate({ _sum: { amount: true, carbonTax: true }, _count: true }),
    prisma.environmentalData.findMany({ orderBy: { date: "desc" }, take: 30 }),
  ]);
  res.json({
    totalProjects: projects,
    totalCredits: credits._count,
    totalTonnesOffset: credits._sum.tonnes || 0,
    totalMerchants: merchants,
    totalPayments: payments._count,
    totalPaymentVolume: payments._sum.amount || 0,
    totalCarbonTax: payments._sum.carbonTax || 0,
    environmentalData: envData,
  });
});

export default router;
