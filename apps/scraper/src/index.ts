import { BrowserService } from './core/Browser.js';
import { FBService } from './services/FBService.js';
import { MarketplaceParser } from './parsers/Marketplace.js';
import { StorageService } from './services/StorageService.js';
import { NotificationService } from './services/NotificationService.js';
import { logger } from './utils/logger.js';

async function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runUltimateCycle() {
  const storage = new StorageService();
  await storage.init();
  
  const appConfig = await storage.getAppConfig();
  const notifier = new NotificationService(appConfig);
  const parser = new MarketplaceParser();
  
  // 1. Get Rotation Assets
  const accounts = await storage.getActiveAccounts();
  const proxies = await storage.getActiveProxies();
  const targets = await storage.getActiveTargets();
  
  if (targets.length === 0) {
    logger.warn('No active targets. Sleeping...');
    return;
  }

  // 2. Loop Through Targets with Account Rotation
  for (let i = 0; i < targets.length; i++) {
    const target = targets[i];
    const account = accounts[i % accounts.length]; // Rotate accounts
    const proxy = proxies.length > 0 ? proxies[i % proxies.length] : null;

    logger.info(`🔄 Rotation: Using [${account?.email || 'Guest'}] for [${target.model}]`);
    
    const browserSvc = new BrowserService();
    const browser = await browserSvc.launch({
      headless: true,
      proxy: proxy ? { server: `${proxy.host}:${proxy.port}`, username: proxy.username || '', password: proxy.password || '' } : undefined
    });

    try {
      const page = await browser.newPage();
      const fbSvc = new FBService(page);
      
      // Auto-Login if account exists
      if (account) {
        await fbSvc.login(account.email, account.password);
      }

      await fbSvc.navigateToMarketplace({ 
        searchQuery: target.model, 
        locationSlug: appConfig?.locationSlug 
      });

      // Human-like scrolling
      for(let s=0; s<3; s++) {
        await fbSvc.scrollDown(1);
        await sleep(Math.random() * 2000 + 1000); 
      }

      const listings = await parser.parseListings(page);
      await storage.addLog(`Found ${listings.length} items for ${target.model}`);

      for (const item of listings) {
        await storage.incrementScannedCount();
        
        // Anti-Scam Scoring
        let scamScore = 0;
        const scamKeywords = (appConfig?.antiScamKeywords || "").toLowerCase().split(',');
        scamKeywords.forEach(kw => {
          if (item.title.toLowerCase().includes(kw.trim())) scamScore += 25;
        });
        if (item.price < (target.targetPrice * 0.4)) scamScore += 50; // Too cheap = Scam

        const isNew = await storage.isNewItem(item.id);
        const isMulus = item.condition === 'Mulus';
        const priceMatch = item.price <= target.maxPrice && item.price >= (target.targetPrice * 0.5);

        if (isNew && priceMatch && scamScore < 75) {
          const profit = target.maxPrice - item.price;
          
          if (profit >= (appConfig?.minProfitThreshold || 0)) {
            const hit = { ...item, targetId: target.id, profit, scamScore, isScam: scamScore >= 50 };
            
            logger.info(`🎯 HIT! ${item.title} | Profit: ${profit}`);
            await storage.saveHit(hit as any);
            await notifier.sendNewListingAlert(hit as any);
          }
        }
      }
    } catch (err: any) {
      logger.error(`Cycle failed: ${err.message}`);
    } finally {
      await browser.close();
    }

    // Random delay between rotations
    await sleep(Math.random() * 5000 + 5000); 
  }
}

// Start the beast
logger.info('🚀 HUNTER ULTIMATE V3.0 ONLINE');
(async () => {
  while (true) {
    try {
      await runUltimateCycle();
      logger.info('Cycle complete. Waiting for next interval...');
      await sleep(5 * 60 * 1000); // 5 mins
    } catch (err) {
      await sleep(60000);
    }
  }
})();
