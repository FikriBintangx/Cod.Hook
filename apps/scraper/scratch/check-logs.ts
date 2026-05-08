import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import "dotenv/config";

async function main() {
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter } as any);

  const count = await prisma.log.count();
  console.log(`TOTAL LOGS IN DB: ${count}`);
  
  const lastLogs = await prisma.log.findMany({ take: 5, orderBy: { timestamp: 'desc' } });
  console.log('LAST 5 LOGS:', JSON.stringify(lastLogs, null, 2));
  
  process.exit(0);
}

main();
