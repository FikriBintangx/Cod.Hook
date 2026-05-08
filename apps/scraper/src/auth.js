const { chromium } = require('playwright');
const path = require('path');
const logger = require('./utils/logger');
const { delay } = require('./utils/delay');

const SESSION_DIR = path.join(__dirname, '../.session');

async function login() {
  logger.info('🚀 Starting Facebook Auth Session System (Persistent Context)...');

  let context;
  try {
    logger.info('🌐 Launching Persistent Chrome...');
    context = await chromium.launchPersistentContext(SESSION_DIR, {
      headless: false,
      channel: 'chrome',
      viewport: { width: 1280, height: 720 },
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
    });
  } catch (e) {
    logger.warn('⚠️ Chrome channel failed, trying default Chromium...');
    context = await chromium.launchPersistentContext(SESSION_DIR, {
      headless: false,
      viewport: { width: 1280, height: 720 },
    });
  }

  const page = context.pages().length > 0 ? context.pages()[0] : await context.newPage();

  try {
    await page.goto('https://www.facebook.com/', { waitUntil: 'networkidle' });

    // Check for checkpoint/checkpoint page
    if (page.url().includes('checkpoint')) {
      logger.error('⛔ DETECTED CHECKPOINT! Please solve it manually in the browser.');
      return;
    }

    // Check if already logged in using more robust selectors
    const isLoggedIn = await page.evaluate(() => {
      // Look for profile icon, notification icon, or marketplace link
      return !!document.querySelector('a[href*="/marketplace/"]') || 
             !!document.querySelector('[aria-label="Facebook"]') ||
             !!document.querySelector('[aria-label="Your profile"]');
    });

    if (isLoggedIn) {
      logger.info('✅ Already logged in!');
    } else {
      logger.warn('⚠️ Please log in manually in the browser window.');
      logger.info('⏳ Waiting for login completion (max 5 minutes)...');

      // Wait for any indicator of a successful login
      await Promise.race([
        page.waitForSelector('a[href*="/marketplace/"]', { timeout: 300000 }),
        page.waitForSelector('[aria-label="Your profile"]', { timeout: 300000 }),
        page.waitForURL('**/marketplace/**', { timeout: 300000 })
      ]);
      
      logger.info('✅ Login detected! Session preserved in .session directory.');
    }

    // Navigate to marketplace to verify
    await page.goto('https://www.facebook.com/marketplace/', { waitUntil: 'networkidle' });
    
    // Final check for checkpoint on marketplace
    if (page.url().includes('checkpoint') || (await page.content()).includes('unusual activity')) {
      logger.error('⛔ Checkpoint detected on Marketplace. Manual action required.');
    } else {
      logger.info('✨ Session is valid and active on Marketplace.');
    }

    await delay(3000, 5000);
    
  } catch (error) {
    logger.error(`❌ Error during auth: ${error.message}`);
  } finally {
    logger.info('🔌 Closing session...');
    await context.close();
  }
}

if (require.main === module) {
  login();
}

module.exports = { login };
