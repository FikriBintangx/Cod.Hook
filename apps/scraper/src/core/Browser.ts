import { chromium, Browser, BrowserContextOptions } from 'playwright';
import { logger } from '../utils/logger.js';

export class BrowserService {
  private browser: Browser | null = null;

  async launch(options?: BrowserContextOptions & { headless?: boolean }) {
    this.browser = await chromium.launch({
      headless: options?.headless ?? true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      proxy: options?.proxy
    });
    logger.info('Browser launched with custom options.');
    return this.browser;
  }

  async close() {
    if (this.browser) await this.browser.close();
  }
}
