import { Page } from 'playwright';
import { logger } from '../utils/logger.js';
import { ScraperConfig } from '../types/index.js';

export class FBService {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async login(email: string, pass: string) {
    try {
      logger.info(`Attempting login for: ${email}`);
      await this.page.goto('https://www.facebook.com/login');
      await this.page.fill('#email', email);
      await this.page.fill('#pass', pass);
      await this.page.click('button[name="login"]');
      await this.page.waitForTimeout(5000); // Wait for redirect
    } catch (err: any) {
      logger.error(`Login failed: ${err.message}`);
    }
  }

  async navigateToMarketplace(config: ScraperConfig) {
    const encodedQuery = encodeURIComponent(config.searchQuery);
    const location = config.locationSlug || 'jakarta';
    const url = `https://www.facebook.com/marketplace/${location}/search?query=${encodedQuery}`;
    
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: 'networkidle' });
    return true;
  }

  async scrollDown(times: number = 3) {
    for (let i = 0; i < times; i++) {
      await this.page.evaluate(() => window.scrollBy(0, window.innerHeight));
      await this.page.waitForTimeout(1000 + Math.random() * 1000);
    }
  }
}
