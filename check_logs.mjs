import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("--- LATEST 10 LOGS ---");
  const logs = await prisma.log.findMany({
    orderBy: { timestamp: "desc" },
    take: 10,
  });
  console.log(JSON.stringify(logs, null, 2));
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
