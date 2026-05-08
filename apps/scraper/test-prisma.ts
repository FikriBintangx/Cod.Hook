import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });

console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'FOUND' : 'MISSING');

// @ts-ignore - testing Prisma 7 constructor
const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL
});

async function test() {
  try {
    const targets = await prisma.searchTarget.findMany();
    console.log('Targets found:', targets.length);
  } catch (err) {
    console.error('Prisma test failed:', err);
    console.error(err);
  } finally {
    await prisma.$disconnect();
  }
}

test();
