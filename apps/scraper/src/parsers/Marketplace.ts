import { Page } from 'playwright';
import { MarketplaceListing } from '../types/index.js';
import { logger } from '../utils/logger.js';

export class MarketplaceParser {
  async parseListings(page: Page): Promise<MarketplaceListing[]> {
    return await page.evaluate(() => {
      const items: any[] = [];
      // Selectors for FB Marketplace
      const elements = document.querySelectorAll('div[role="main"] div[style*="max-width:"]');
      
      elements.forEach((el) => {
        try {
          const linkEl = el.querySelector('a[href*="/marketplace/item/"]');
          if (!linkEl) return;
          
          const titleEl = el.querySelector('span[style*="-webkit-line-clamp: 2"]');
          const priceEl = el.querySelector('span[style*="color: var(--primary-text)"]');
          const imageEl = el.querySelector('img');
          const locationEl = el.querySelector('span[style*="color: var(--secondary-text)"]');

          if (!titleEl || !priceEl) return;

          const title = titleEl.textContent || '';
          const priceRaw = priceEl.textContent || '0';
          const price = parseInt(priceRaw.replace(/[^\d]/g, '')) || 0;
          const link = (linkEl as HTMLAnchorElement).href;
          const id = link.split('/item/')[1].split('/')[0];
          const location = locationEl?.textContent || 'Unknown';
          const imageUrl = imageEl?.src || '';

          // --- V3.0 ENHANCEMENTS (Regex on Client Side) ---
          const text = title.toLowerCase();
          
          // BH Detection
          let bh: number | undefined;
          const bhMatch = text.match(/bh\s*(\d{2,3})/);
          if (bhMatch) bh = parseInt(bhMatch[1]);

          // Storage Detection
          let storage: string | undefined;
          const storageMatch = text.match(/(\d{2,3})\s*(gb|tb)/);
          if (storageMatch) storage = storageMatch[0].toUpperCase();

          // Condition Detection
          let condition = "Normal";
          if (text.includes("minus") || text.includes("retak") || text.includes("shadow")) condition = "Minus";
          if (text.includes("mulus") || text.includes("like new")) condition = "Mulus";
          if (text.includes("bypass") || text.includes("locked")) condition = "Bypass/Locked";

          items.push({
            id,
            title,
            price,
            location,
            link,
            imageUrl,
            isSold: false,
            bh,
            storage,
            condition
          });
        } catch (err) {}
      });
      return items;
    });
  }
}
