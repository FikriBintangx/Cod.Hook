import dotenv from 'dotenv';
import path from 'path';

// Look for .env in the root project directory
dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });

export interface PriceTarget {
  model: string;
  storage: string;
  buyPrice: number;  // Target beli kita (maksimal)
  sellPrice: number; // Harga jual pasar
}

export const config = {
  telegram: {
    token: process.env.TELEGRAM_BOT_TOKEN,
    chatId: process.env.TELEGRAM_CHAT_ID,
  },
  redis: {
    url: process.env.REDIS_URL || 'redis://localhost:6379',
  },
  scraper: {
    interval: parseInt(process.env.SCRAPE_INTERVAL_MS || '300000', 10),
    // Price List yang kamu berikan (dalam jutaan, dikonversi ke angka penuh)
    priceList: [
      { model: 'iPhone 13', storage: '128GB', buyPrice: 4700000, sellPrice: 5100000 },
      { model: 'iPhone 13', storage: '256GB', buyPrice: 5300000, sellPrice: 5800000 },
      { model: 'iPhone 15 Plus', storage: '128GB', buyPrice: 7700000, sellPrice: 8300000 },
      { model: 'iPhone 15 Plus', storage: '256GB', buyPrice: 8400000, sellPrice: 9000000 },
      { model: 'iPhone 15', storage: '128GB', buyPrice: 7000000, sellPrice: 7500000 },
      { model: 'iPhone 15', storage: '512GB', buyPrice: 8000000, sellPrice: 8700000 },
      { model: 'iPhone 14 Plus', storage: '128GB', buyPrice: 5800000, sellPrice: 6300000 },
      { model: 'iPhone 11', storage: '64GB', buyPrice: 2700000, sellPrice: 3200000 },
      { model: 'iPhone 11', storage: '128GB', buyPrice: 3200000, sellPrice: 3700000 },
      { model: 'iPhone 12', storage: '128GB', buyPrice: 2900000, sellPrice: 3700000 },
    ] as PriceTarget[],
    defaultTargets: [
      { id: 'def-1', model: 'iPhone 13', storage: '128GB', buyPrice: 4700000, sellPrice: 5100000, isActive: true },
      { id: 'def-2', model: 'iPhone 15', storage: '128GB', buyPrice: 7000000, sellPrice: 7500000, isActive: true },
      { id: 'def-3', model: 'iPhone 11', storage: '128GB', buyPrice: 3200000, sellPrice: 3700000, isActive: true },
    ]
  }
};

