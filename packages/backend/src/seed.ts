import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding EcoFlow database...");

  // Projects
  const p1 = await prisma.project.create({
    data: {
      name: "Amazon Rainforest Preservation",
      description: "Protecting 50,000 hectares of primary rainforest in the Amazon basin through community-led conservation efforts.",
      location: "Manaus, Brazil",
      methodology: "REDD+ Avoided Deforestation",
      estimatedCredits: 25000,
      status: "verified",
      ownerWallet: "0x1234567890abcdef1234567890abcdef12345678",
      imageUrl: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800",
    },
  });
  const p2 = await prisma.project.create({
    data: {
      name: "Saharan Solar Farm Initiative",
      description: "Large-scale solar energy project displacing fossil fuel electricity generation across North Africa.",
      location: "Ouarzazate, Morocco",
      methodology: "Clean Energy Generation",
      estimatedCredits: 18000,
      status: "verified",
      ownerWallet: "0x2345678901abcdef2345678901abcdef23456789",
      imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
    },
  });
  const p3 = await prisma.project.create({
    data: {
      name: "Southeast Asian Mangrove Restoration",
      description: "Restoring 10,000 hectares of mangrove forests along coastal Vietnam and Indonesia.",
      location: "Mekong Delta, Vietnam",
      methodology: "Blue Carbon Restoration",
      estimatedCredits: 12000,
      status: "pending",
      ownerWallet: "0x3456789012abcdef3456789012abcdef34567890",
      imageUrl: "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?w=800",
    },
  });
  const p4 = await prisma.project.create({
    data: {
      name: "Kenya Cookstove Distribution",
      description: "Distributing efficient cookstoves to 100,000 households to reduce biomass burning.",
      location: "Nairobi, Kenya",
      methodology: "Energy Efficiency - Households",
      estimatedCredits: 8000,
      status: "verified",
      ownerWallet: "0x4567890123abcdef4567890123abcdef45678901",
    },
  });

  // Verifications
  await prisma.verification.createMany({
    data: [
      { projectId: p1.id, verifierWallet: "0xaaaa111122223333444455556666777788889999", status: "approved", notes: "Satellite data confirmed. Community engagement strong.", score: 92 },
      { projectId: p2.id, verifierWallet: "0xaaaa111122223333444455556666777788889999", status: "approved", notes: "Energy output verified. Grid connection confirmed.", score: 88 },
      { projectId: p4.id, verifierWallet: "0xbbbb111122223333444455556666777788889999", status: "approved", notes: "Distribution records verified. Fuel savings measured.", score: 85 },
    ],
  });

  // Carbon Credits
  await prisma.carbonCredit.createMany({
    data: [
      { projectId: p1.id, tonnes: 500, priceUsd: 15.50, ownerWallet: "0x1234567890abcdef1234567890abcdef12345678", status: "listed", vintage: 2024, tokenId: 0 },
      { projectId: p1.id, tonnes: 300, priceUsd: 16.00, ownerWallet: "0x5555666677778888999900001111222233334444", status: "active", vintage: 2024, tokenId: 1 },
      { projectId: p2.id, tonnes: 1000, priceUsd: 12.75, ownerWallet: "0x2345678901abcdef2345678901abcdef23456789", status: "listed", vintage: 2024, tokenId: 2 },
      { projectId: p2.id, tonnes: 200, priceUsd: 13.00, ownerWallet: "0x6666777788889999000011112222333344445555", status: "retired", vintage: 2023, tokenId: 3 },
      { projectId: p4.id, tonnes: 750, priceUsd: 10.25, ownerWallet: "0x4567890123abcdef4567890123abcdef45678901", status: "listed", vintage: 2024, tokenId: 4 },
    ],
  });

  // Merchants
  const m1 = await prisma.merchant.create({
    data: { name: "Green Beans Coffee", walletAddress: "0xcccc111122223333444455556666777788889999", category: "Food & Beverage", totalReceived: 15420.50, totalCarbonTax: 314.70 },
  });
  const m2 = await prisma.merchant.create({
    data: { name: "EcoWear Clothing", walletAddress: "0xdddd111122223333444455556666777788889999", category: "Retail", totalReceived: 8750.00, totalCarbonTax: 178.57 },
  });

  // Payments
  await prisma.payment.createMany({
    data: [
      { merchantId: m1.id, payerWallet: "0x5555666677778888999900001111222233334444", amount: 45.00, carbonTax: 0.90, txHash: "0xabc123" },
      { merchantId: m1.id, payerWallet: "0x6666777788889999000011112222333344445555", amount: 120.00, carbonTax: 2.40, txHash: "0xdef456" },
      { merchantId: m2.id, payerWallet: "0x5555666677778888999900001111222233334444", amount: 89.99, carbonTax: 1.80, txHash: "0xghi789" },
    ],
  });

  // Environmental Data
  const metrics = ["total_credits_issued", "total_tonnes_offset", "total_retired", "carbon_tax_collected"];
  const values = [2750, 45200, 200, 493.27];
  for (let i = 0; i < metrics.length; i++) {
    await prisma.environmentalData.create({ data: { metric: metrics[i], value: values[i] } });
  }

  console.log("✅ Seed complete!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
