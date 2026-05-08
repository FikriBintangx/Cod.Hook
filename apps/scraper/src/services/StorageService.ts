import { PrismaClient } from '@prisma/client';
import { logger } from '../utils/logger.js';
import { MarketplaceListing } from '../types/index.js';

export class StorageService {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async init() {
    try {
      await this.prisma.$connect();
      logger.info('Database (V3.0) connected.');
    } catch (err: any) {
      logger.error(`DB Connect fail: ${err.message}`);
    }
  }

  // --- SETTINGS ---
  async getAppConfig() {
    try {
      return await this.prisma.settings.upsert({
        where: { id: 'system-settings' },
        update: {},
        create: { id: 'system-settings' }
      });
    } catch (err) { return null; }
  }

  // --- ACCOUNTS & PROXIES (Rotation) ---
  async getActiveAccounts() {
    return await this.prisma.fBAccount.findMany({ where: { status: 'ACTIVE' } });
  }

  async getActiveProxies() {
    return await this.prisma.proxy.findMany({ where: { status: 'ACTIVE' } });
  }

  // --- TARGETS ---
  async getActiveTargets() {
    return await this.prisma.searchTarget.findMany({ where: { isActive: true } });
  }

  // --- LISTINGS & HIT TRACKING ---
  async isNewItem(id: string) {
    const existing = await this.prisma.listing.findUnique({ where: { id } });
    return !existing;
  }

  async saveHit(item: MarketplaceListing & { targetId: string }) {
    try {
      await this.prisma.listing.create({
        data: {
          id: item.id,
          fbId: item.id,
          title: item.title,
          price: item.price,
          location: item.location,
          url: item.link,
          imageUrl: item.imageUrl || '',
          searchTargetId: item.targetId,
          profit: item.profit || 0,
          bh: item.bh,
          condition: item.condition,
          isScam: item.isScam || false,
          scamScore: item.scamScore || 0,
          status: 'FOUND'
        }
      });
      
      // Update Daily Stats
      const today = new Date();
      today.setHours(0,0,0,0);
      await this.prisma.dailyStats.upsert({
        where: { date: today },
        update: { 
          totalHits: { increment: 1 },
          potentialProfit: { increment: item.profit || 0 }
        },
        create: { 
          date: today, 
          totalHits: 1, 
          potentialProfit: item.profit || 0 
        }
      });
    } catch (err: any) {
      logger.error(`Save Hit fail: ${err.message}`);
    }
  }

  // --- LOGGING ---
  async addLog(message: string, level: string = 'INFO') {
    try {
      await this.prisma.log.create({
        data: { message, level }
      });
    } catch (err) {
      console.log(`[${level}] ${message}`);
    }
  }

  async incrementScannedCount() {
    const today = new Date();
    today.setHours(0,0,0,0);
    await this.prisma.dailyStats.upsert({
      where: { date: today },
      update: { totalScanned: { increment: 1 } },
      create: { date: today, totalScanned: 1 }
    });
  }
}
