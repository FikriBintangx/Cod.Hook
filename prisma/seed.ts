import { PrismaClient } from "@prisma/client";

async function main() {
  const prisma = new PrismaClient();
  
  console.log("🛠️ Seeding Database V3.0...");

  // 1. Create Default Settings
  await prisma.settings.upsert({
    where: { id: 'system-settings' },
    update: {},
    create: {
      id: 'system-settings',
      scanIntervalMins: 5,
      antiScamKeywords: "minus,bypass,locked,iCloud,jasa,promo,kredit",
      minProfitThreshold: 500000,
      locationSlug: "jakarta"
    }
  });

  // 2. Create Initial Search Targets (V3.0 Schema)
  const targets = [
    { model: "iPhone 13", maxPrice: 7500000, targetPrice: 6500000, keywords: "128gb,ibox" },
    { model: "iPhone 11", maxPrice: 4000000, targetPrice: 3500000, keywords: "128gb,ibox" },
    { model: "iPhone 12", maxPrice: 5500000, targetPrice: 4800000, keywords: "128gb,ibox" },
    { model: "iPhone 14", maxPrice: 10500000, targetPrice: 9500000, keywords: "128gb,ibox" }
  ];

  for (const t of targets) {
    await prisma.searchTarget.create({
      data: { ...t, isActive: true }
    });
  }

  console.log("✅ Seeding Sukses! Target buruan sudah siap di database.");
  await prisma.$disconnect();
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});
